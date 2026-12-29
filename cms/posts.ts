import { cache } from "react";
import config from "@payload-config";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";
import { getPayload } from "payload";
import type { Autore as Autor, Categoria, Midia, Post } from "@/payload-types";
import { gerarSlug } from "./slug";

export const SITE_URL = "https://www.hypehour.com.br";
export const absoluta = (url: string) => new URL(url, SITE_URL).toString();
export const urlPost = (post: Pick<Post, "slug">) => `${SITE_URL}/blog/${post.slug}`;

/** Só posts publicados: `overrideAccess: false` sem usuário aplica a regra do visitante. */
export const listarPosts = cache(async (): Promise<Post[]> => {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    overrideAccess: false,
    pagination: false,
    sort: "-publicadoEm",
    select: { titulo: true, resumo: true, slug: true, capa: true, categoria: true, publicadoEm: true, atualizadoEm: true },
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

/** Versão mais recente do post, inclusive rascunho. Só para quem está logado no painel. */
export async function buscarPrevia(id: number, headers: Headers) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers });
  if (user?.collection !== "users") return { logado: false as const };
  const post = await payload.findByID({
    collection: "posts",
    id,
    draft: true,
    overrideAccess: false,
    user,
    disableErrors: true,
  });
  return { logado: true as const, post: post as Post | null };
}

/** Escolhidos no painel ou, sem escolha, os mais recentes da mesma categoria. */
export async function postsRelacionados(post: Post): Promise<Post[]> {
  const todos = (await listarPosts()).filter((p) => p.id !== post.id);
  const ids = (post.postsRelacionados ?? []).map((p) => (typeof p === "object" ? p.id : p));
  if (ids.length) return ids.flatMap((id) => todos.find((p) => p.id === id) ?? []);
  const categoria = nomeCategoria(post.categoria);
  return categoria ? todos.filter((p) => nomeCategoria(p.categoria) === categoria).slice(0, 3) : [];
}

export const nomeCategoria = (c: Post["categoria"]) => (c && typeof c === "object" ? (c as Categoria).nome : undefined);
export const dadosAutor = (a: Post["autor"]) => (a && typeof a === "object" ? (a as Autor) : undefined);

type Tamanho = keyof NonNullable<Midia["sizes"]>;

export function imagem(m: number | null | undefined | Midia, tamanho: Tamanho) {
  if (!m || typeof m !== "object") return undefined;
  const t = m.sizes?.[tamanho];
  const url = t?.url || m.url;
  if (!url) return undefined;
  return {
    url,
    alt: m.alt,
    width: (t?.url ? t.width : m.width) || 1200,
    height: (t?.url ? t.height : m.height) || 675,
  };
}

/** Imagem das redes sociais: a da aba SEO, a capa ou uma gerada com o título do post. */
export function imagemSocial(post: Post) {
  return (
    imagem(post.meta?.image || post.capa, "og") ?? {
      url: `/blog/${post.slug}/imagem`,
      alt: post.titulo,
      width: 1200,
      height: 630,
    }
  );
}

const cortar = (texto: string, max: number) =>
  texto.length <= max ? texto : `${texto.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;

const SUFIXO = " | Hypehour";

export function textosSeo(post: Post) {
  const base = post.meta?.title || post.titulo || "";
  const description = post.meta?.description || cortar(post.resumo ?? "", 158);
  return {
    // O nome do site só entra se o título couber no resultado do Google (~60 caracteres).
    title: base.length + SUFIXO.length <= 60 ? base + SUFIXO : base,
    description,
    ogTitle: post.meta?.ogTitulo || base,
    ogDescription: post.meta?.ogDescricao || description,
  };
}

export const datas = (post: Post) => {
  const publicado = post.publicadoEm ?? undefined;
  const revisado = post.atualizadoEm ?? undefined;
  return { publicado, atualizado: revisado && publicado && revisado > publicado ? revisado : publicado };
};

export const dataPorExtenso = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" })
    : "";

export function estatisticas(post: Post) {
  // Um rascunho pode ainda não ter conteúdo.
  if (!post.conteudo) return { palavras: 0, minutos: 1 };
  const texto = convertLexicalToPlaintext({ data: post.conteudo as Parameters<typeof convertLexicalToPlaintext>[0]["data"] });
  const palavras = texto.split(/\s+/).filter(Boolean).length;
  return { palavras, minutos: Math.max(1, Math.round(palavras / 200)) };
}

type No = { type?: string; tag?: string; text?: string; children?: No[] };
export const textoDoNo = (no: No): string => no.text ?? (no.children ?? []).map(textoDoNo).join("");

export type Secao = { id: string; texto: string; nivel: "h2" | "h3" };

/** Lista os H2/H3 com um id único cada, para o sumário e para os links diretos. */
export function secoes(post: Post) {
  const ids = new Map<unknown, string>();
  const usados = new Map<string, number>();
  const lista: Secao[] = [];
  for (const no of (post.conteudo?.root.children ?? []) as No[]) {
    if (no.type !== "heading") continue;
    const texto = textoDoNo(no).trim();
    const slug = gerarSlug(texto) || "secao";
    const n = (usados.get(slug) ?? 0) + 1;
    usados.set(slug, n);
    const id = n > 1 ? `${slug}-${n}` : slug;
    ids.set(no, id);
    if (texto && (no.tag === "h2" || no.tag === "h3")) lista.push({ id, texto, nivel: no.tag });
  }
  return { ids, lista };
}
