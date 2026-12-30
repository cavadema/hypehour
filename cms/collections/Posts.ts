import { revalidatePath } from "next/cache";
import { APIError, type CollectionConfig } from "payload";
import { logado, publicadoOuLogado } from "../access";
import { gerarSlug } from "../slug";

const enderecoExterno = (v: unknown) =>
  /^https?:\/\/\S+$/.test(String(v ?? "")) || "Use um endereço que comece com https://";
const caminhoInterno = (v: unknown) =>
  /^\/(?!\/)[a-z0-9/-]*$/.test(String(v ?? "")) || "Use o caminho da página, como /ia-para-planilhas";

/** Atualiza as páginas do blog e o sitemap. Fora do Next.js (ex.: scripts) não há cache a limpar. */
function atualizarSite(slugs: (string | null | undefined)[]) {
  try {
    revalidatePath("/"); // Cards do blog na página inicial.
    revalidatePath("/blog");
    // Os outros posts mostram este em "Leia também".
    revalidatePath("/blog/[slug]", "page");
    revalidatePath("/sitemap.xml");
    for (const slug of new Set(slugs.filter(Boolean))) {
      revalidatePath(`/blog/${slug}`);
      revalidatePath(`/blog/${slug}/imagem`);
    }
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
    // Botão de prévia: abre a última versão salva com o visual do site.
    preview: (doc) => (doc?.id ? `/previa/${doc.id}` : null),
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
      ({ data, originalDoc }) => {
        // Mudar o título não muda o endereço de um post que já existe.
        if (data && data.slug === undefined && originalDoc?.slug) data.slug = originalDoc.slug;
        else if (data && !data.slug && data.titulo) data.slug = gerarSlug(data.titulo);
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
    {
      type: "tabs",
      tabs: [
        {
          label: "Conteúdo",
          fields: [
            {
              name: "titulo",
              label: "Título",
              type: "text",
              required: true,
              admin: { description: "É o H1 da página. O título para o Google fica na aba SEO." },
            },
            {
              name: "resumo",
              type: "textarea",
              required: true,
              maxLength: 300,
              admin: { description: "Aparece na lista do blog e no início do post." },
            },
            {
              name: "respostaRapida",
              label: "Resposta rápida",
              type: "textarea",
              maxLength: 450,
              admin: {
                description: "Responda à pergunta principal do post em 40 a 60 palavras. Ajuda a aparecer nos trechos em destaque.",
              },
            },
            {
              name: "capa",
              label: "Imagem de capa",
              type: "upload",
              relationTo: "midia",
              admin: { description: "Horizontal, com pelo menos 1200 px de largura." },
            },
            { name: "legendaCapa", label: "Legenda ou crédito da capa", type: "text" },
            { name: "conteudo", label: "Conteúdo", type: "richText", required: true },
          ],
        },
        {
          label: "Complementos",
          fields: [
            {
              name: "faq",
              label: "Perguntas frequentes",
              labels: { singular: "Pergunta", plural: "Perguntas" },
              type: "array",
              fields: [
                { name: "pergunta", type: "text", required: true },
                { name: "resposta", type: "textarea", required: true },
              ],
            },
            {
              name: "fontes",
              labels: { singular: "Fonte", plural: "Fontes" },
              type: "array",
              admin: { description: "Opcional. Prefira links no próprio texto; use a lista só em posts com muitas referências." },
              fields: [
                { name: "titulo", label: "Título", type: "text", required: true },
                { name: "url", label: "Endereço", type: "text", required: true, validate: enderecoExterno },
              ],
            },
            {
              name: "paginasRelacionadas",
              label: "Páginas do Hypehour relacionadas",
              labels: { singular: "Página", plural: "Páginas" },
              type: "array",
              admin: { description: "Links internos para as categorias e ferramentas do site." },
              fields: [
                { name: "titulo", label: "Texto do link", type: "text", required: true },
                { name: "caminho", type: "text", required: true, validate: caminhoInterno, admin: { description: "Ex.: /ia-para-planilhas" } },
              ],
            },
            {
              name: "postsRelacionados",
              label: "Leia também",
              type: "relationship",
              relationTo: "posts",
              hasMany: true,
              maxRows: 3,
              filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
              admin: { description: "Vazio = os mais recentes da mesma categoria." },
            },
          ],
        },
      ],
    },
    {
      name: "slug",
      label: "Endereço (slug)",
      type: "text",
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Vazio = gerado pelo título. Evite mudar depois de publicar." },
    },
    { name: "autor", type: "relationship", relationTo: "autores", admin: { position: "sidebar" } },
    { name: "categoria", type: "relationship", relationTo: "categorias", admin: { position: "sidebar" } },
    {
      name: "publicadoEm",
      label: "Publicado em",
      type: "date",
      admin: {
        position: "sidebar",
        description: "Vazio = agora. Com data futura, o post aparece no site em até 1 hora depois do horário.",
        date: { pickerAppearance: "dayAndTime", displayFormat: "dd/MM/yyyy HH:mm" },
      },
    },
    {
      name: "atualizadoEm",
      label: "Conteúdo atualizado em",
      type: "date",
      admin: { position: "sidebar", description: "Mude só quando revisar o conteúdo de verdade. É a data que o Google recebe." },
    },
  ],
};
