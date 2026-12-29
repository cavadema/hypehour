import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { dataPorExtenso, imagem, listarPosts, nomeCategoria, SITE_URL } from "@/cms/posts";

const titulo = "Blog de Inteligência Artificial";
const descricao = "Testes, comparações e guias práticos de ferramentas de inteligência artificial, em português.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: titulo,
    description: descricao,
    url: `${SITE_URL}/blog`,
    siteName: "Hypehour",
    images: [{ url: `${SITE_URL}/logo.png` }],
    locale: "pt_BR",
    type: "website",
  },
};

export default async function Blog() {
  const posts = await listarPosts();

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">Blog</span>
      </nav>
      <h1 className="text-3xl font-bold mb-4">{titulo}</h1>
      <p className="mb-8 text-gray-600">{descricao}</p>

      {posts.length === 0 && <p className="text-gray-500">Os primeiros posts chegam em breve.</p>}

      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => {
          const capa = imagem(post.capa, "card");
          return (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block bg-white rounded-xl shadow hover:shadow-lg transition border border-gray-100 overflow-hidden"
            >
              {capa && (
                <Image src={capa.url} alt={capa.alt} width={capa.width} height={capa.height} className="w-full h-auto" />
              )}
              <div className="p-5">
                <p className="text-sm text-gray-500 mb-1">
                  {[nomeCategoria(post.categoria), dataPorExtenso(post.publicadoEm)].filter(Boolean).join(" · ")}
                </p>
                <h2 className="font-semibold text-lg mb-1">{post.titulo}</h2>
                <p className="text-gray-500 text-sm">{post.resumo}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
