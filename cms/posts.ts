import { cache } from "react";
import config from "@payload-config";
import { getPayload } from "payload";
import type { Categoria, Midia, Post } from "@/payload-types";

export const SITE_URL = "https://www.hypehour.com.br";

/** Só posts publicados: `overrideAccess: false` sem usuário aplica a regra do visitante. */
export const listarPosts = cache(async (): Promise<Post[]> => {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    overrideAccess: false,
    pagination: false,
    sort: "-publicadoEm",
    select: { titulo: true, resumo: true, slug: true, capa: true, categoria: true, publicadoEm: true, updatedAt: true },
  });
  return docs as Post[];
});

export const buscarPost = cache(async (slug: string): Promise<Post | undefined> => {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    overrideAccess: false,
    limit: 1,
    where: { slug: { equals: slug } },
  });
  return docs[0];
});

export const nomeCategoria = (c: Post["categoria"]) => (c && typeof c === "object" ? (c as Categoria).nome : undefined);

export function imagem(m: Post["capa"], tamanho: "card" | "capa") {
  if (!m || typeof m !== "object") return undefined;
  const midia = m as Midia;
  const t = midia.sizes?.[tamanho];
  const url = t?.url || midia.url;
  if (!url) return undefined;
  return { url, alt: midia.alt, width: t?.width || midia.width || 1200, height: t?.height || midia.height || 675 };
}

export const dataPorExtenso = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" })
    : "";
