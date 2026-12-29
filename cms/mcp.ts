import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import type { mcpPlugin } from "@payloadcms/plugin-mcp";
import type { PayloadRequest } from "payload";
// O plugin MCP ainda usa os tipos do zod 3.
import { z } from "zod/v3";

type Ferramenta = NonNullable<NonNullable<Parameters<typeof mcpPlugin>[0]["mcp"]>["tools"]>[number];
// Os tipos do zod daqui e do plugin vêm de cópias diferentes; em execução são compatíveis.
const parametros = (forma: z.ZodRawShape) => forma as unknown as Ferramenta["parameters"];

const resposta = (texto: string) => ({ content: [{ type: "text" as const, text: texto }] });

async function paraRichText(markdown: string, req: PayloadRequest) {
  const editorConfig = await editorConfigFactory.default({ config: req.payload.config });
  return convertMarkdownToLexical({ editorConfig, markdown });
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
    description: "Cria um post do blog como RASCUNHO, com o conteúdo em Markdown. Nunca publica.",
    parameters: parametros({
      titulo: z.string().min(5).max(120).describe("Título do post"),
      resumo: z.string().min(20).max(300).describe("Resumo de uma ou duas frases"),
      markdown: z.string().min(1).describe("Conteúdo em Markdown, sem repetir o título. Use ## e ###."),
      metaTitulo: z.string().max(70).optional().describe("Título para o Google"),
      metaDescricao: z.string().max(170).optional().describe("Descrição para o Google"),
    }),
    handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
      const { titulo, resumo, markdown, metaTitulo, metaDescricao } = args as Record<string, string>;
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
          meta: { title: metaTitulo, description: metaDescricao },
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
    }),
    handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
      const { id, titulo, resumo, markdown } = args as { id: number } & Record<string, string | undefined>;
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
        },
      });
      return resposta(`Nova versão do post ${id} salva como rascunho. Revise em ${urlPainel(req, id)}`);
    },
  },
];
