import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { buscarPrevia, textosSeo } from "@/cms/posts";
import Artigo from "../../blog/Artigo";

// Prévia de rascunhos, só para quem está logado no painel. Nunca entra no Google.
export const metadata: Metadata = { title: "Prévia", robots: { index: false, follow: false } };

export default async function Previa({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const painel = `/admin/collections/posts/${id}`;
  const previa = await buscarPrevia(Number(id), await headers());
  if (!previa.logado) redirect(`/admin/login?redirect=${encodeURIComponent(painel)}`);
  const { post } = previa;
  if (!post) notFound();
  const publicado = post._status === "published";
  const seo = textosSeo(post);

  return (
    <>
      <aside className="bg-amber-100 text-amber-950 text-sm" aria-label="Aviso de prévia">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <p>
            <strong>Prévia.</strong>{" "}
            {publicado ? "Esta versão está publicada." : "Rascunho: só quem está logado no painel vê esta página."}{" "}
            <Link href={painel} className="underline">Voltar ao painel</Link>
          </p>
          <details className="mt-1">
            <summary className="cursor-pointer">Como deve aparecer no Google</summary>
            <p className="mt-2 font-medium">{seo.title}</p>
            <p className="break-all">hypehour.com.br/blog/{post.slug}</p>
            <p>{seo.description}</p>
          </details>
        </div>
      </aside>
      <Artigo post={post} />
    </>
  );
}
