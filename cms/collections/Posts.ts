import { revalidatePath } from "next/cache";
import { APIError, type CollectionConfig } from "payload";
import { logado, publicadoOuLogado } from "../access";
import { gerarSlug } from "../slug";

/** Atualiza as páginas do blog e o sitemap. Fora do Next.js (ex.: scripts) não há cache a limpar. */
function atualizarSite(slugs: (string | null | undefined)[]) {
  try {
    revalidatePath("/blog");
    revalidatePath("/sitemap.xml");
    for (const slug of new Set(slugs.filter(Boolean))) revalidatePath(`/blog/${slug}`);
  } catch {
    // Chamado fora de uma requisição do Next.js.
  }
}

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Post", plural: "Posts" },
  admin: {
    useAsTitle: "titulo",
    group: "Blog",
    defaultColumns: ["titulo", "categoria", "_status", "publicadoEm"],
  },
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    create: logado,
    read: publicadoOuLogado,
    readVersions: logado,
    update: logado,
    delete: logado,
  },
  hooks: {
    beforeOperation: [
      // Trava de segurança: pelo MCP (Claude) nada é publicado, despublicado nem apagado.
      ({ args, operation, req }) => {
        if (req.payloadAPI !== "MCP") return args;
        if (operation === "delete" || operation === "deleteByID") {
          throw new APIError("Pelo MCP não é permitido apagar posts.", 403);
        }
        if (operation === "create" || operation === "update" || operation === "updateByID") {
          if (args.data?._status === "published") {
            throw new APIError("Pelo MCP só é permitido salvar rascunhos. Publique pelo painel.", 403);
          }
          return { ...args, draft: true };
        }
        return args;
      },
    ],
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && data.titulo) data.slug = gerarSlug(data.titulo);
        else if (data?.slug) data.slug = gerarSlug(data.slug);
        return data;
      },
    ],
    beforeChange: [
      ({ data }) => {
        if (data._status === "published" && !data.publicadoEm) data.publicadoEm = new Date().toISOString();
        return data;
      },
    ],
    afterChange: [
      ({ doc, previousDoc }) => {
        if (doc._status === "published" || previousDoc?._status === "published") {
          atualizarSite([doc.slug, previousDoc?.slug]);
        }
        return doc;
      },
    ],
    afterDelete: [({ doc }) => atualizarSite([doc.slug])],
  },
  fields: [
    { name: "titulo", label: "Título", type: "text", required: true },
    {
      name: "resumo",
      type: "textarea",
      required: true,
      maxLength: 300,
      admin: { description: "Aparece na lista do blog e no início do post." },
    },
    { name: "capa", label: "Imagem de capa", type: "upload", relationTo: "midia" },
    { name: "conteudo", label: "Conteúdo", type: "richText", required: true },
    {
      name: "slug",
      label: "Endereço (slug)",
      type: "text",
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Vazio = gerado pelo título. Evite mudar depois de publicar." },
    },
    { name: "categoria", type: "relationship", relationTo: "categorias", admin: { position: "sidebar" } },
    {
      name: "publicadoEm",
      label: "Publicado em",
      type: "date",
      admin: { position: "sidebar", description: "Preenchido ao publicar." },
    },
  ],
};
