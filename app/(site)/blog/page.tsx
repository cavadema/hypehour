import type { Metadata } from "next";
import Link from "next/link";
import { listarPosts, SITE_URL } from "@/cms/posts";
import CartaoPost from "./CartaoPost";

// Os posts programados aparecem quando a página se refaz.
export const revalidate = 3600;

const titulo = "Blog de Inteligência Artificial";
const descricao = "Testes, comparações e guias práticos de ferramentas de inteligência artificial, em português.";
const imagens = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hypehour" }];

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: titulo,
    description: descricao,
    url: `${SITE_URL}/blog`,
    siteName: "Hypehour",
    images: imagens,
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: titulo, description: descricao, images: imagens, creator: "@hypehourbr" },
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
        {posts.map((post) => (
          <CartaoPost key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
