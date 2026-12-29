import path from "path";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { mcpPlugin } from "@payloadcms/plugin-mcp";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { pt } from "@payloadcms/translations/languages/pt";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Autores } from "./cms/collections/Autores";
import { Categorias } from "./cms/collections/Categorias";
import { Midia } from "./cms/collections/Midia";
import { Posts } from "./cms/collections/Posts";
import { Users } from "./cms/collections/Users";
import { recursosEditor } from "./cms/editor";
import { ferramentasMcp } from "./cms/mcp";

const raiz = process.cwd();

if (!process.env.PAYLOAD_SECRET) {
  throw new Error("Defina PAYLOAD_SECRET no arquivo .env (veja .env.example).");
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: raiz, importMapFile: path.resolve(raiz, "app/(payload)/admin/importMap.js") },
    meta: { titleSuffix: " | Hypehour CMS" },
  },
  i18n: { supportedLanguages: { pt }, fallbackLanguage: "pt" },
  collections: [Posts, Categorias, Autores, Midia, Users],
  editor: lexicalEditor({ features: recursosEditor }),
  secret: process.env.PAYLOAD_SECRET,
  // Protótipo: banco em um arquivo local. Em produção, trocar por Postgres.
  // Mudou algum campo? Rode `npm run cms:nova-migracao` e depois `npm run cms:migrar`.
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || "file:./.cms/hypehour.db" },
    push: false,
    migrationDir: path.resolve(raiz, "cms/migrations"),
  }),
  graphQL: { disable: true },
  sharp,
  typescript: { outputFile: path.resolve(raiz, "payload-types.ts") },
  plugins: [
    seoPlugin({
      collections: ["posts"],
      uploadsCollection: "midia",
      tabbedUI: true,
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          type: "collapsible",
          label: "Redes sociais (opcional)",
          admin: { initCollapsed: true, description: "Vazio = usa o título, a descrição e a imagem acima." },
          fields: [
            { name: "ogTitulo", label: "Título ao compartilhar", type: "text", maxLength: 90 },
            { name: "ogDescricao", label: "Descrição ao compartilhar", type: "textarea", maxLength: 200 },
          ],
        },
      ],
      generateTitle: ({ doc }) => doc?.titulo || "",
      generateDescription: ({ doc }) => doc?.resumo || "",
      generateURL: ({ doc }) => `https://www.hypehour.com.br/blog/${doc?.slug || ""}`,
    }),
    mcpPlugin({
      collections: {
        posts: { enabled: { find: true }, description: "Posts do blog do Hypehour" },
        categorias: { enabled: { find: true }, description: "Categorias do blog" },
      },
      mcp: { tools: ferramentasMcp },
    }),
  ],
});
