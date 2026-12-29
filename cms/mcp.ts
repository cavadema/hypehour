import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import type { mcpPlugin } from "@payloadcms/plugin-mcp";
import type { PayloadRequest } from "payload";
// O plugin MCP ainda usa os tipos do zod 3.
import { z } from "zod/v3";
import { recursosEditor } from "./editor";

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
  faq: z.array(z.object({ pergunta: z.string().min(5), resposta: z.string().min(10) })).max(8).optional().describe("Perguntas reais de quem pesquisa o tema, sem repetir o texto"),
  fontes: z.array(z.object({ titulo: z.string().min(3), url: z.string().url() })).max(15).optional().describe("Páginas realmente consultadas. Nunca invente endereços"),
  paginasRelacionadas: z.array(z.object({ titulo: z.string().min(3), caminho: z.string().regex(/^\/[a-z0-9/-]+$/) })).max(8).optional().describe("Páginas existentes do Hypehour, ex.: /ia-para-planilhas"),
  metaTitulo: z.string().max(60).optional().describe("Título para o Google, até 60 caracteres, com o termo principal no começo"),
  metaDescricao: z.string().max(160).optional().describe("Descrição para o Google, de 120 a 160 caracteres"),
};

type Opcionais = {
  respostaRapida?: string;
  faq?: { pergunta: string; resposta: string }[];
  fontes?: { titulo: string; url: string }[];
  paginasRelacionadas?: { titulo: string; caminho: string }[];
  metaTitulo?: string;
  metaDescricao?: string;
};

function dadosOpcionais({ metaTitulo, metaDescricao, ...a }: Opcionais) {
  return {
    ...(a.respostaRapida && { respostaRapida: a.respostaRapida }),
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
        },
      });
      return resposta(`Nova versão do post ${id} salva como rascunho. Revise em ${urlPainel(req, id)}`);
    },
  },
];
