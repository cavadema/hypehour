import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  absoluta,
  buscarPost,
  dadosAutor,
  datas,
  imagemSocial,
  listarPosts,
  nomeCategoria,
  textosSeo,
  urlPost,
} from "@/cms/posts";
import Artigo from "../Artigo";
import { schemaPost } from "./schema";

// Os posts programados aparecem quando a página se refaz.
export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await listarPosts()).map(({ slug }) => ({ slug: slug! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await buscarPost((await params).slug);
  if (!post) return {};
  const { title, description, ogTitle, ogDescription } = textosSeo(post);
  const { publicado, atualizado } = datas(post);
  const social = imagemSocial(post);
  const images = [{ ...social, url: absoluta(social.url) }];
  const autor = dadosAutor(post.autor);
  return {
    title: { absolute: title },
    description,
    authors: autor ? [{ name: autor.nome, url: autor.perfil || undefined }] : [{ name: "Hypehour" }],
    alternates: { canonical: urlPost(post) },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: urlPost(post),
      siteName: "Hypehour",
      images,
      locale: "pt_BR",
      type: "article",
      publishedTime: publicado,
      modifiedTime: atualizado,
      section: nomeCategoria(post.categoria),
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images, creator: "@hypehourbr" },
  };
}

export default async function PaginaPost({ params }: Props) {
  const post = await buscarPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        // O "<" é escapado porque o texto vem do CMS e não pode fechar a tag script.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaPost(post)).replace(/</g, "\\u003c") }}
      />
      <Artigo post={post} />
    </>
  );
}
