import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { buscarPost, dataPorExtenso, imagem, listarPosts, nomeCategoria, SITE_URL } from "@/cms/posts";
import estilos from "./post.module.css";

type Props = { params: Promise<{ slug: string }> };

const absoluta = (url: string) => new URL(url, SITE_URL).toString();

export async function generateStaticParams() {
  return (await listarPosts()).map(({ slug }) => ({ slug: slug! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await buscarPost((await params).slug);
  if (!post) return {};
  const title = post.meta?.title || post.titulo;
  const description = post.meta?.description || post.resumo;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const capa = imagem(post.meta?.image || post.capa, "capa");
  const images = [{ url: capa ? absoluta(capa.url) : `${SITE_URL}/logo.png` }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Hypehour",
      images,
      locale: "pt_BR",
      type: "article",
      publishedTime: post.publicadoEm || undefined,
      modifiedTime: post.updatedAt,
    },
    twitter: { card: "summary_large_image", title, description, images, creator: "@hypehourbr" },
  };
}

export default async function PaginaPost({ params }: Props) {
  const post = await buscarPost((await params).slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const capa = imagem(post.capa, "capa");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.titulo,
        description: post.resumo,
        url,
        mainEntityOfPage: url,
        inLanguage: "pt-BR",
        datePublished: post.publicadoEm,
        dateModified: post.updatedAt,
        ...(capa && { image: absoluta(capa.url) }),
        author: { "@type": "Organization", name: "Hypehour", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Hypehour", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.titulo, item: url },
        ],
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto py-10 px-4">
      <script
        type="application/ld+json"
        // O "<" é escapado porque o texto vem do CMS e não pode fechar a tag script.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-black transition-colors">Blog</Link>
      </nav>
      <p className="text-sm text-gray-500 mb-2">
        {[nomeCategoria(post.categoria), dataPorExtenso(post.publicadoEm)].filter(Boolean).join(" · ")}
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">{post.titulo}</h1>
      <p className="text-lg text-gray-600 mb-8">{post.resumo}</p>
      {capa && (
        <Image
          src={capa.url}
          alt={capa.alt}
          width={capa.width}
          height={capa.height}
          preload
          className="w-full h-auto rounded-xl mb-8"
        />
      )}
      <RichText data={post.conteudo} className={estilos.conteudo} />
    </article>
  );
}
