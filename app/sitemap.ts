import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { datas, listarPosts } from "@/cms/posts";

// Publicar um post avisa o sitemap (cms/collections/Posts.ts), mas na Vercel o aviso
// não teve efeito. Com o prazo, ele se atualiza sozinho em até uma hora.
export const revalidate = 3600;

const BASE_URL = "https://www.hypehour.com.br";

const EXCLUDED_DIRS = new Set(["ferramentas", "blog"]);

// Datas reais de última alteração (último commit que tocou a pasta da página),
// geradas por scripts/generate-lastmod.mjs e commitadas em data/lastmod.json.
const LASTMOD: Record<string, string> = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "data", "lastmod.json"), "utf8")
);

function lastModFor(route: string): string | undefined {
  return LASTMOD[route];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const appDir = path.join(process.cwd(), "app", "(site)");

  const categoryDirs = fs
    .readdirSync(appDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !EXCLUDED_DIRS.has(d.name))
    .filter((d) => fs.existsSync(path.join(appDir, d.name, "page.tsx")))
    .map((d) => d.name);

  const toolsDir = path.join(appDir, "ferramentas");
  const toolDirs = fs
    .readdirSync(toolsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .filter((d) => fs.existsSync(path.join(toolsDir, d.name, "page.tsx")))
    .map((d) => d.name);

  // O blog só entra no sitemap quando houver post publicado.
  const posts = await listarPosts();

  return [
    {
      url: BASE_URL,
      lastModified: lastModFor("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...categoryDirs.map((slug) => ({
      url: `${BASE_URL}/${slug}`,
      lastModified: lastModFor(`/${slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...toolDirs.map((slug) => ({
      url: `${BASE_URL}/ferramentas/${slug}`,
      lastModified: lastModFor(`/ferramentas/${slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...(posts.length
      ? [
          {
            url: `${BASE_URL}/blog`,
            lastModified: posts.map((p) => datas(p).atualizado ?? "").sort().at(-1),
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    ...posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: datas(post).atualizado,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
