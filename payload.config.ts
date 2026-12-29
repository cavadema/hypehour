import path from "path";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { mcpPlugin } from "@payloadcms/plugin-mcp";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { pt } from "@payloadcms/translations/languages/pt";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Categorias } from "./cms/collections/Categorias";
import { Midia } from "./cms/collections/Midia";
import { Posts } from "./cms/collections/Posts";
import { Users } from "./cms/collections/Users";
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
  collections: [Posts, Categorias, Midia, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET,
  // Protótipo: banco em um arquivo local. Em produção, trocar por Postgres.
  db: sqliteAdapter({ client: { url: process.env.DATABASE_URL || "file:./.cms/hypehour.db" } }),
  graphQL: { disable: true },
  sharp,
  typescript: { outputFile: path.resolve(raiz, "payload-types.ts") },
  plugins: [
    seoPlugin({
      collections: ["posts"],
      uploadsCollection: "midia",
      tabbedUI: false,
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
