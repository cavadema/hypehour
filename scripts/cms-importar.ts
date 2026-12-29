// Uso: npm run cms:nuvem importar
// Copia .cms/exportacao.json e as imagens para a nuvem. Pode rodar de novo: o que já existe lá é mantido.
import fs from "node:fs";
import path from "node:path";
import config from "@payload-config";
import { getPayload } from "payload";
import type { Autore, Categoria, Midia, Post } from "../payload-types";

type Exportacao = { categorias: Categoria[]; autores: Autore[]; midia: Midia[]; posts: Post[] };
type Colecao = keyof Exportacao;

const payload = await getPayload({ config });
if (payload.db.name !== "postgres") throw new Error("A importação só grava no banco da nuvem.");

const dados: Exportacao = JSON.parse(fs.readFileSync(".cms/exportacao.json", "utf8"));

// Os números (ids) mudam na nuvem; aqui fica a correspondência entre o antigo e o novo.
const novos: Record<Colecao, Map<number, number>> = {
  categorias: new Map(),
  autores: new Map(),
  midia: new Map(),
  posts: new Map(),
};
const idNovo = (colecao: Colecao, ref: unknown) => {
  if (ref === null || ref === undefined) return ref as null | undefined;
  const novo = novos[colecao].get(Number(ref));
  if (!novo) throw new Error(`Não encontrei ${colecao} ${ref} na exportação.`);
  return novo;
};

/** Tira os campos que o banco preenche sozinho e os que serão gravados depois. */
function limpar<T extends object, K extends keyof T = never>(doc: T, ...depois: K[]) {
  const fora = new Set<PropertyKey>(["id", "createdAt", "updatedAt", ...depois]);
  return Object.fromEntries(Object.entries(doc).filter(([k]) => !fora.has(k))) as Omit<T, "id" | "createdAt" | "updatedAt" | K>;
}

/** Troca os ids de imagens e de posts citados dentro do texto. */
function trocarReferencias(no: unknown): unknown {
  if (Array.isArray(no)) return no.map(trocarReferencias);
  if (!no || typeof no !== "object") return no;
  const obj = Object.fromEntries(Object.entries(no).map(([k, v]) => [k, trocarReferencias(v)]));
  if (typeof obj.relationTo === "string" && obj.relationTo in novos && ["number", "string"].includes(typeof obj.value)) {
    obj.value = idNovo(obj.relationTo as Colecao, obj.value);
  }
  return obj;
}

async function existente(colecao: Colecao, campo: string, valor: unknown) {
  const { docs } = await payload.find({
    collection: colecao,
    depth: 0,
    draft: true,
    limit: 1,
    where: { [campo]: { equals: valor } },
  });
  return docs[0]?.id;
}

const contagem = { criados: 0, mantidos: 0 };
async function copiar<T extends { id: number }>(colecao: Colecao, doc: T, campo: keyof T & string, criar: () => Promise<{ id: number }>) {
  const jaExiste = await existente(colecao, campo, doc[campo]);
  novos[colecao].set(doc.id, jaExiste ?? (await criar()).id);
  contagem[jaExiste ? "mantidos" : "criados"]++;
  return !jaExiste;
}

for (const m of dados.midia) {
  await copiar("midia", m, "filename", () =>
    payload.create({
      collection: "midia",
      data: { alt: m.alt },
      filePath: path.resolve(".cms/midia", path.basename(m.filename ?? "")),
    }),
  );
}
for (const c of dados.categorias) {
  await copiar("categorias", c, "nome", () => payload.create({ collection: "categorias", data: limpar(c) }));
}
for (const a of dados.autores) {
  await copiar("autores", a, "nome", () =>
    payload.create({ collection: "autores", data: { ...limpar(a), foto: idNovo("midia", a.foto) } }),
  );
}

// Posts que citam outros posts (no texto ou em "Leia também") precisam que todos já existam.
const criados: Post[] = [];
for (const p of dados.posts) {
  const criou = await copiar("posts", p, "slug", () =>
    payload.create({
      collection: "posts",
      draft: true,
      data: {
        ...limpar(p, "conteudo", "postsRelacionados"),
        _status: "draft",
        capa: idNovo("midia", p.capa),
        autor: idNovo("autores", p.autor),
        categoria: idNovo("categorias", p.categoria),
        meta: { ...p.meta, image: idNovo("midia", p.meta?.image) },
      } as Post,
    }),
  );
  if (criou) criados.push(p);
}
for (const p of criados) {
  await payload.update({
    collection: "posts",
    id: novos.posts.get(p.id)!,
    draft: p._status !== "published",
    data: {
      conteudo: trocarReferencias(p.conteudo) as Post["conteudo"],
      postsRelacionados: p.postsRelacionados?.map((r) => idNovo("posts", r)!),
      _status: p._status,
    },
  });
  console.log(`${p._status === "published" ? "Publicado" : "Rascunho"}: ${p.titulo}`);
}

console.log(`Pronto: ${contagem.criados} itens criados e ${contagem.mantidos} já existentes mantidos.`);
process.exit(0);
