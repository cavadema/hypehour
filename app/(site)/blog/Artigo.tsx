import Image from "next/image";
import Link from "next/link";
import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import {
  dadosAutor,
  dataPorExtenso,
  datas,
  estatisticas,
  imagem,
  nomeCategoria,
  postsRelacionados,
  secoes,
  urlPost,
} from "@/cms/posts";
import type { Post } from "@/payload-types";
import CartaoPost from "./CartaoPost";
import estilos from "./post.module.css";

/** O post como aparece no site. Usado na página publicada e na prévia do painel. */
export default async function Artigo({ post }: { post: Post }) {
  const capa = imagem(post.capa, "capa");
  const autor = dadosAutor(post.autor);
  const foto = imagem(autor?.foto, "quadrada");
  const { publicado, atualizado } = datas(post);
  const { ids, lista } = secoes(post);
  const relacionados = await postsRelacionados(post);
  const link = encodeURIComponent(urlPost(post));
  const texto = encodeURIComponent(post.titulo);

  const conversores: JSXConvertersFunction = ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const Titulo = node.tag === "h1" ? "h2" : node.tag;
      return <Titulo id={ids.get(node)}>{nodesToJSX({ nodes: node.children })}</Titulo>;
    },
  });

  return (
    <div className="max-w-[44rem] mx-auto py-10 px-4">
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-black transition-colors">Blog</Link>
        <span>/</span>
        <span className="text-black font-medium truncate">{post.titulo}</span>
      </nav>

      <article>
        <header className="mb-8">
          {nomeCategoria(post.categoria) && (
            <p className="text-sm font-medium text-gray-600 mb-2">{nomeCategoria(post.categoria)}</p>
          )}
          <h1 className="text-3xl sm:text-[2.5rem] font-bold leading-tight sm:leading-[1.15] mb-4 text-balance">{post.titulo}</h1>
          <p className="text-lg sm:text-xl sm:leading-8 text-gray-600 mb-4">{post.resumo}</p>
          <p className="text-sm text-gray-500">
            Por <span className="font-medium text-gray-900">{autor?.nome ?? "Equipe Hypehour"}</span>
            {publicado && (
              <>
                {" · "}
                <time dateTime={publicado}>{dataPorExtenso(publicado)}</time>
              </>
            )}
            {atualizado !== publicado && (
              <>
                {" · Atualizado em "}
                <time dateTime={atualizado}>{dataPorExtenso(atualizado)}</time>
              </>
            )}
            {` · ${estatisticas(post).minutos} min de leitura`}
          </p>
        </header>

        {capa && (
          <figure className="mb-8">
            <Image
              src={capa.url}
              alt={capa.alt}
              width={capa.width}
              height={capa.height}
              sizes="(min-width: 768px) 672px, 100vw"
              preload
              className="w-full h-auto rounded-xl"
            />
            {post.legendaCapa && <figcaption className="text-sm text-gray-500 mt-2">{post.legendaCapa}</figcaption>}
          </figure>
        )}

        {post.respostaRapida && (
          <section className="bg-white border border-gray-200 rounded-xl p-5 mb-8" aria-labelledby="resposta-rapida">
            <p id="resposta-rapida" className="font-semibold text-gray-900 mb-2">Resposta rápida</p>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{post.respostaRapida}</p>
          </section>
        )}

        {lista.length >= 3 && (
          <details className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-8" open>
            <summary className="font-semibold text-gray-900 cursor-pointer">Neste artigo</summary>
            <nav aria-label="Neste artigo">
              <ul className="mt-3 space-y-2 text-gray-700">
                {lista.map((s) => (
                  <li key={s.id} className={s.nivel === "h3" ? "pl-5 text-sm" : ""}>
                    <a href={`#${s.id}`} className="hover:underline">{s.texto}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        )}

        {post.conteudo && <RichText data={post.conteudo} converters={conversores} className={estilos.conteudo} />}

        {!!post.faq?.length && (
          <section className="mt-12" aria-labelledby="perguntas-frequentes">
            <h2 id="perguntas-frequentes" className="text-2xl sm:text-[1.75rem] font-bold mb-4 text-gray-900">Perguntas frequentes</h2>
            <div className="bg-white rounded-xl border border-gray-200 px-5">
              {post.faq.map((f, i) => (
                <details key={f.id ?? i} className="border-b border-gray-200 last:border-0 py-4" open={i === 0}>
                  <summary className="font-medium text-gray-900 cursor-pointer">{f.pergunta}</summary>
                  <p className="text-gray-600 leading-relaxed mt-2 whitespace-pre-line">{f.resposta}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {!!post.fontes?.length && (
          <section className="mt-12" aria-labelledby="fontes">
            <h2 id="fontes" className="text-lg font-bold mb-3 text-gray-900">Fontes</h2>
            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-600">
              {post.fontes.map((f, i) => (
                <li key={f.id ?? i}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline">{f.titulo}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="mt-12 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-6">
            Compartilhar:{" "}
            <a href={`https://wa.me/?text=${texto}%20${link}`} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp</a>
            {" · "}
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${link}`} target="_blank" rel="noopener noreferrer" className="underline">LinkedIn</a>
            {" · "}
            <a href={`https://x.com/intent/post?text=${texto}&url=${link}`} target="_blank" rel="noopener noreferrer" className="underline">X</a>
          </p>
          {autor && (
            <div className="flex gap-4 items-start">
              {foto && <Image src={foto.url} alt={foto.alt} width={64} height={64} className="rounded-full w-16 h-16 object-cover" />}
              <div>
                <p className="font-semibold text-gray-900">
                  {autor.perfil ? (
                    <a href={autor.perfil} target="_blank" rel="noopener noreferrer" className="hover:underline">{autor.nome}</a>
                  ) : (
                    autor.nome
                  )}
                </p>
                {autor.cargo && <p className="text-sm text-gray-500">{autor.cargo}</p>}
                {autor.bio && <p className="text-sm text-gray-600 mt-1">{autor.bio}</p>}
              </div>
            </div>
          )}
        </footer>
      </article>

      {!!post.paginasRelacionadas?.length && (
        <section className="mt-12" aria-labelledby="veja-no-hypehour">
          <h2 id="veja-no-hypehour" className="text-xl font-bold mb-4 text-gray-900">Veja no Hypehour</h2>
          <ul className="flex flex-wrap gap-3">
            {post.paginasRelacionadas.map((p, i) => (
              <li key={p.id ?? i}>
                <Link href={p.caminho} className="block bg-white border border-gray-200 rounded-full px-4 py-2 text-sm hover:border-gray-900 transition">
                  {p.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {relacionados.length > 0 && (
        <section className="mt-12" aria-labelledby="leia-tambem">
          <h2 id="leia-tambem" className="text-xl font-bold mb-4 text-gray-900">Leia também</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {relacionados.map((p) => (
              <CartaoPost key={p.id} post={p} nivel="h3" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
