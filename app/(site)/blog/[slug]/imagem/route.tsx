import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { buscarPost, listarPosts, nomeCategoria } from "@/cms/posts";

// Imagem de compartilhamento usada quando o post não tem capa.
export const dynamic = "force-static";
export const revalidate = 3600;

export async function generateStaticParams() {
  return (await listarPosts()).map(({ slug }) => ({ slug: slug! }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const post = await buscarPost((await params).slug);
  if (!post) notFound();
  const tamanho = post.titulo.length > 70 ? 56 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #ffffff 0%, #eef0f4 100%)",
          color: "#0a0a0a",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#555" }}>{nomeCategoria(post.categoria) || "Blog"}</div>
        <div style={{ display: "flex", fontSize: tamanho, fontWeight: 800, lineHeight: 1.15 }}>{post.titulo}</div>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", background: "#000", color: "#fff", fontSize: 26, padding: "10px 26px", borderRadius: 999 }}>
            hypehour.com.br/blog
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
