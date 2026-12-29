import { absoluta, dadosAutor, datas, estatisticas, imagem, imagemSocial, nomeCategoria, SITE_URL, urlPost } from "@/cms/posts";
import type { Post } from "@/payload-types";

const ORGANIZACAO = `${SITE_URL}/#organization`; // Definida no layout do site.

export function schemaPost(post: Post) {
  const url = urlPost(post);
  const autor = dadosAutor(post.autor);
  const { publicado, atualizado } = datas(post);
  const capas = (["capa", "retrato43", "quadrada"] as const).flatMap((t) => imagem(post.capa, t)?.url ?? []);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#artigo`,
        headline: post.titulo,
        description: post.meta?.description || post.resumo,
        ...(post.respostaRapida && { abstract: post.respostaRapida }),
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "pt-BR",
        datePublished: publicado,
        dateModified: atualizado,
        image: [...new Set(capas.length ? capas : [imagemSocial(post).url])].map(absoluta),
        articleSection: nomeCategoria(post.categoria),
        wordCount: estatisticas(post).palavras,
        author: autor
          ? {
              "@type": "Person",
              name: autor.nome,
              jobTitle: autor.cargo || undefined,
              description: autor.bio || undefined,
              url: autor.perfil || undefined,
            }
          : { "@type": "Organization", "@id": ORGANIZACAO, name: "Hypehour", url: SITE_URL },
        publisher: { "@type": "Organization", "@id": ORGANIZACAO, name: "Hypehour", url: SITE_URL },
        citation: post.fontes?.length ? post.fontes.map((f) => f.url) : undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.titulo, item: url },
        ],
      },
      ...(post.faq?.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: post.faq.map((f) => ({
                "@type": "Question",
                name: f.pergunta,
                acceptedAnswer: { "@type": "Answer", text: f.resposta },
              })),
            },
          ]
        : []),
    ],
  };
}
