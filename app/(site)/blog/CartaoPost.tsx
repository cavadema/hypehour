import Image from "next/image";
import Link from "next/link";
import { dataPorExtenso, imagem, nomeCategoria } from "@/cms/posts";
import type { Post } from "@/payload-types";

export default function CartaoPost({ post, nivel: Titulo = "h2" }: { post: Post; nivel?: "h2" | "h3" }) {
  const capa = imagem(post.capa, "card");
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block h-full bg-white rounded-xl shadow hover:shadow-lg transition border border-gray-100 overflow-hidden"
    >
      {capa && (
        <Image
          src={capa.url}
          alt={capa.alt}
          width={capa.width}
          height={capa.height}
          sizes="(min-width: 640px) 50vw, 100vw"
          className="w-full h-auto"
        />
      )}
      <div className="p-5">
        <p className="text-sm text-gray-500 mb-1">
          {[nomeCategoria(post.categoria), dataPorExtenso(post.publicadoEm)].filter(Boolean).join(" · ")}
        </p>
        <Titulo className="font-semibold text-lg mb-1">{post.titulo}</Titulo>
        <p className="text-gray-500 text-sm line-clamp-3">{post.resumo}</p>
      </div>
    </Link>
  );
}
