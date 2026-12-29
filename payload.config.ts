import path from "path";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { mcpPlugin } from "@payloadcms/plugin-mcp";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { pt } from "@payloadcms/translations/languages/pt";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Autores } from "./cms/collections/Autores";
import { Categorias } from "./cms/collections/Categorias";
import { Midia } from "./cms/collections/Midia";
import { Posts } from "./cms/collections/Posts";
import { Users } from "./cms/collections/Users";
import { recursosEditor } from "./cms/editor";
import { LIMITE_IMAGEM } from "./cms/limites";
import { ferramentasMcp } from "./cms/mcp";

const raiz = process.cwd();

if (!process.env.PAYLOAD_SECRET) {
  throw new Error("Defina PAYLOAD_SECRET no arquivo .env (veja .env.example).");
}

// Neste computador: banco em um arquivo e imagens em .cms/midia.
// Na Vercel: Postgres e Vercel Blob, porque lá os arquivos gravados se perdem.
const urlBanco = process.env.DATABASE_URL || "file:./.cms/hypehour.db";
const usaPostgres = /^postgres(ql)?:\/\//.test(urlBanco);
const tokenBlob = process.env.BLOB_READ_WRITE_TOKEN;

// Os dois andam juntos: com o Blob ligado, a tabela de imagens ganha uma coluna.
if ((process.env.VERCEL || usaPostgres || tokenBlob) && !(usaPostgres && tokenBlob)) {
  throw new Error("Na nuvem, use um banco Postgres (DATABASE_URL) junto com um Blob (BLOB_READ_WRITE_TOKEN).");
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
  // Mudou algum campo? Rode `npm run cms:nova-migracao` (gera para os dois bancos) e `npm run cms:migrar`.
  db: usaPostgres
    ? postgresAdapter({
        pool: { connectionString: urlBanco, max: 5 },
        push: false,
        migrationDir: path.resolve(raiz, "cms/migrations-postgres"),
      })
    : sqliteAdapter({
        client: { url: urlBanco },
        push: false,
        migrationDir: path.resolve(raiz, "cms/migrations"),
      }),
  upload: {
    limits: { fileSize: LIMITE_IMAGEM },
    abortOnLimit: true,
    responseOnLimit: "Imagem maior que 4 MB. Reduza o arquivo e tente de novo.",
  },
  graphQL: { disable: true },
  sharp,
  typescript: { outputFile: path.resolve(raiz, "payload-types.ts") },
  plugins: [
    // Sem o token, as imagens ficam na pasta local.
    vercelBlobStorage({ collections: { midia: true }, token: tokenBlob }),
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
