import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import type { mcpPlugin } from "@payloadcms/plugin-mcp";
import { APIError, type PayloadRequest } from "payload";
// O plugin MCP ainda usa os tipos do zod 3.
import { z } from "zod/v3";
import { recursosEditor } from "./editor";
import { LIMITE_IMAGEM } from "./limites";
import { gerarSlug } from "./slug";

type Ferramenta = NonNullable<NonNullable<Parameters<typeof mcpPlugin>[0]["mcp"]>["tools"]>[number];
// Os tipos do zod daqui e do plugin vêm de cópias diferentes; em execução são compatíveis.
const parametros = (forma: z.ZodRawShape) => forma as unknown as Ferramenta["parameters"];

const resposta = (texto: string) => ({ content: [{ type: "text" as const, text: texto }] });

async function paraRichText(markdown: string, req: PayloadRequest) {
  const editorConfig = await editorConfigFactory.fromFeatures({ config: req.payload.config, features: recursosEditor });
  // Só o título do post é H1.
  return convertMarkdownToLexical({ editorConfig, markdown: markdown.replace(/^# /gm, "## ") });
}

const camposOpcionais = {
  respostaRapida: z.string().max(450).optional().describe("Resposta direta à pergunta principal, em 40 a 60 palavras"),
  faq: z.array(z.object({ pergunta: z.string().min(5), resposta: z.string().min(10) })).max(12).optional().describe("Perguntas reais de quem pesquisa o tema, sem repetir o texto"),
  fontes: z.array(z.object({ titulo: z.string().min(3), url: z.string().url() })).max(15).optional().describe("Opcional: prefira links no texto. Só páginas realmente consultadas. [] apaga a lista"),
  paginasRelacionadas: z.array(z.object({ titulo: z.string().min(3), caminho: z.string().regex(/^\/[a-z0-9/-]+$/) })).max(8).optional().describe("Páginas existentes do Hypehour, ex.: /ia-para-planilhas"),
  slug: z.string().regex(/^[a-z0-9-]{3,80}$/).optional().describe("Endereço curto do post. Não mude em post já publicado"),
  publicarEm: z.string().datetime({ offset: true }).optional().describe("Data programada, ex.: 2027-01-02T08:00:00-03:00. Só vale depois que uma pessoa publicar pelo painel"),
  categoriaId: z.number().int().optional().describe("Número da categoria, obtido com findCategorias"),
  capa: z
    .object({
      url: z.string().url().describe("Endereço direto da foto em images.unsplash.com ou images.pexels.com, com pelo menos 1600 px de largura"),
      alt: z.string().min(10).max(200).describe("Descrição da foto para quem não consegue vê-la"),
      credito: z.string().min(3).max(150).describe("Ex.: Foto: Nome / Unsplash"),
    })
    .optional()
    .describe("Foto de capa. Confira antes, na página da foto, se a licença é a gratuita"),
  metaTitulo: z.string().max(60).optional().describe("Título para o Google, até 60 caracteres, com o termo principal no começo"),
  metaDescricao: z.string().max(160).optional().describe("Descrição para o Google, de 120 a 160 caracteres"),
};

type Opcionais = {
  respostaRapida?: string;
  faq?: { pergunta: string; resposta: string }[];
  fontes?: { titulo: string; url: string }[];
  paginasRelacionadas?: { titulo: string; caminho: string }[];
  slug?: string;
  publicarEm?: string;
  categoriaId?: number;
  capa?: { url: string; alt: string; credito: string };
  metaTitulo?: string;
  metaDescricao?: string;
};

function dadosOpcionais({ metaTitulo, metaDescricao, ...a }: Opcionais) {
  return {
    ...(a.respostaRapida && { respostaRapida: a.respostaRapida }),
    ...(a.slug && { slug: a.slug }),
    ...(a.publicarEm && { publicadoEm: new Date(a.publicarEm).toISOString() }),
    ...(a.categoriaId && { categoria: a.categoriaId }),
    ...(a.faq && { faq: a.faq }),
    ...(a.fontes && { fontes: a.fontes }),
    ...(a.paginasRelacionadas && { paginasRelacionadas: a.paginasRelacionadas }),
    ...((metaTitulo || metaDescricao) && {
      meta: { ...(metaTitulo && { title: metaTitulo }), ...(metaDescricao && { description: metaDescricao }) },
    }),
  };
}

const urlPainel = (req: PayloadRequest, id: number | string) =>
  `${req.payload.config.serverURL || req.origin || ""}/admin/collections/posts/${id}`;

// Só bancos de imagens gratuitos. A lista fechada também impede baixar algo de outro endereço.
const BANCOS_DE_IMAGENS = ["images.unsplash.com", "images.pexels.com"];

async function baixarImagem(endereco: string) {
  const url = new URL(endereco);
  if (url.protocol !== "https:" || !BANCOS_DE_IMAGENS.includes(url.host)) {
    throw new APIError(`Use uma imagem de: ${BANCOS_DE_IMAGENS.join(", ")}.`, 400);
  }
  const r = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30_000) });
  const mimetype = r.headers.get("content-type")?.split(";")[0] ?? "";
  const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[mimetype];
  if (!r.ok || !ext) throw new APIError("O endereço não devolveu uma imagem.", 400);
  if (Number(r.headers.get("content-length")) > LIMITE_IMAGEM) throw new APIError("Imagem maior que 4 MB.", 400);
  const data = Buffer.from(await r.arrayBuffer());
  if (data.length > LIMITE_IMAGEM) throw new APIError("Imagem maior que 4 MB.", 400);
  return { data, mimetype, ext, size: data.length };
}

async function salvarCapa({ url, alt, credito }: NonNullable<Opcionais["capa"]>, nome: string, req: PayloadRequest) {
  const { data, mimetype, ext, size } = await baixarImagem(url);
  const imagem = await req.payload.create({
    collection: "midia",
    overrideAccess: false,
    user: req.user,
    req,
    data: { alt },
    file: { data, mimetype, size, name: `${gerarSlug(nome)}.${ext}` },
  });
  return { capa: imagem.id, legendaCapa: credito };
}

/**
 * Ferramentas que o Claude recebe. Escrever em Markdown é mais simples e confiável do que
 * montar o JSON do editor, e as duas salvam só rascunho (ver a trava em Posts.ts).
 */
export const ferramentasMcp: Ferramenta[] = [
  {
    name: "criarRascunho",
    description: "Cria um post do blog como RASCUNHO, com o conteúdo em Markdown (aceita tabelas). Nunca publica. Não invente testes, preços ou números: o que não foi verificado deve ficar marcado como [CONFERIR].",
    parameters: parametros({
      titulo: z.string().min(5).max(120).describe("Título do post"),
      resumo: z.string().min(20).max(300).describe("Resumo de uma ou duas frases"),
      markdown: z.string().min(1).describe("Conteúdo em Markdown, sem repetir o título. Use ## e ###."),
      ...camposOpcionais,
    }),
    handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
      const { titulo, resumo, markdown, ...resto } = args as { titulo: string; resumo: string; markdown: string } & Opcionais;
      const post = await req.payload.create({
        collection: "posts",
        draft: true,
        overrideAccess: false,
        user: req.user,
        req,
        data: {
          titulo,
          resumo,
          conteudo: await paraRichText(markdown, req),
          ...dadosOpcionais(resto),
          ...(resto.capa && (await salvarCapa(resto.capa, resto.slug || titulo, req))),
        },
      });
      return resposta(`Rascunho ${post.id} criado. Revise em ${urlPainel(req, post.id)}`);
    },
  },
  {
    name: "atualizarRascunho",
    description:
      "Salva uma nova versão em RASCUNHO de um post existente. Se ele já estiver publicado, o site não muda até alguém publicar pelo painel.",
    parameters: parametros({
      id: z.number().int().describe("Número do post"),
      titulo: z.string().min(5).max(120).optional(),
      resumo: z.string().min(20).max(300).optional(),
      markdown: z.string().min(1).optional().describe("Substitui TODO o conteúdo atual"),
      ...camposOpcionais,
    }),
    handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
      const { id, titulo, resumo, markdown, ...resto } = args as {
        id: number;
        titulo?: string;
        resumo?: string;
        markdown?: string;
      } & Opcionais;
      await req.payload.update({
        collection: "posts",
        id,
        draft: true,
        overrideAccess: false,
        user: req.user,
        req,
        data: {
          ...(titulo && { titulo }),
          ...(resumo && { resumo }),
          ...(markdown && { conteudo: await paraRichText(markdown, req) }),
          ...dadosOpcionais(resto),
          ...(resto.capa && (await salvarCapa(resto.capa, resto.slug || `capa-post-${id}`, req))),
        },
      });
      return resposta(`Nova versão do post ${id} salva como rascunho. Revise em ${urlPainel(req, id)}`);
    },
  },
];
