import FAQSection from "./FAQSection";
import ExpandableContent from "./ExpandableContent";
import { EnvelopeIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const newsletters = [
  {
    nome: "Ben's Bites",
    url: "https://www.bensbites.com/",
    descricao: "Newsletter diária com as principais novidades, tutoriais e ferramentas de IA para profissionais.",
  },
  {
    nome: "Semana em IA",
    url: "https://semanaemai.com.br/",
    descricao: "Newsletter brasileira com resumos de notícias, ferramentas e prompts práticos para produtividade com IA.",
  },
  {
    nome: "Expert Insights",
    url: "https://guifav.dev/blog/assinar/",
    descricao: "Newsletter gratuita em português com os artigos de Guilherme Favaron sobre IA aplicada, dados e engenharia de software, com código, arquitetura e decisões técnicas. Um email a cada artigo novo.",
  },
  {
    nome: "AINews",
    url: "https://news.smol.ai/",
    descricao: "Resumos diários das principais notícias de IA para engenheiros e desenvolvedores.",
  },
  {
    nome: "AiDrop",
    url: "https://www.aidrop.news/",
    descricao: "Resumos semanais de avanços em IA: ferramentas, prompts e modelos novos.",
  },
  {
    nome: "AI Factory News",
    url: "https://materiais.distrito.me/report/newsletter",
    descricao: "Newsletter do Distrito focada em inteligência artificial e inovação.",
  },
  {
    nome: "IAí?",
    url: "https://oglobo.globo.com/blogs/iai/",
    descricao: "Newsletter do O Globo sobre como a IA transforma o dia a dia.",
  },
  {
    nome: "The Rundown AI",
    url: "https://www.therundown.ai/",
    descricao: "Newsletter diária com as principais notícias e tendências de IA.",
  },
  {
    nome: "Mindstream",
    url: "https://www.mindstream.news/",
    descricao: "Análises profundas e insights sobre o futuro da inteligência artificial.",
  },
  {
    nome: "AI Breakfast",
    url: "https://aibreakfast.beehiiv.com/",
    descricao: "Comece o dia com as principais novidades de IA direto no seu inbox.",
  },
  {
    nome: "TLDR AI",
    url: "https://tldr.tech/ai",
    descricao: "Resumos rápidos das principais notícias de IA em formato TLDR.",
  },
  {
    nome: "IA Sobcontrole",
    url: "https://www.iasobcontrole.tech/",
    descricao: "Newsletter brasileira sobre inteligência artificial e tecnologia.",
  },
  {
    nome: "O Algoritmo",
    url: "https://news.o-algoritmo.com/",
    descricao: "Newsletter sobre algoritmos, IA e o impacto da tecnologia na sociedade.",
  },
  {
    nome: "The Neuron",
    url: "http://theneuron.ai/",
    descricao: "Insights e curadoria sobre IA aplicada e pesquisa.",
  },
  {
    nome: "The AI Valley",
    url: "https://www.theaivalley.com/",
    descricao: "Notícias e tendências diárias do ecossistema de IA.",
  },
  {
    nome: "FutureTools",
    url: "https://futuretools.beehiiv.com/",
    descricao: "Newsletter sobre as melhores ferramentas de IA lançadas recentemente.",
  },
];

export const metadata = {
  title: "Newsletters de Inteligência Artificial",
  description: "Lista completa de newsletters sobre inteligência artificial para se manter atualizado com as principais novidades e tendências.",
  alternates: {
    canonical: "https://www.hypehour.com.br/newsletters-de-ia",
  },
  openGraph: {
    title: "Newsletters de Inteligência Artificial",
    description: "Lista completa de newsletters sobre inteligência artificial para se manter atualizado com as principais novidades e tendências.",
    url: "https://www.hypehour.com.br/newsletters-de-ia",
    siteName: 'Hypehour',
    images: [{ url: 'https://www.hypehour.com.br/logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Newsletters de Inteligência Artificial",
    description: "Lista completa de newsletters sobre inteligência artificial para se manter atualizado com as principais novidades e tendências.",
    images: ['https://www.hypehour.com.br/logo.png'],
    creator: '@hypehourbr',
  },
};

export default function NewslettersDeIA() {
  return (
    <main className="max-w-6xl mx-auto py-10 px-4">
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">Newsletters de IA</span>
      </nav>
      <div className="flex items-center gap-3 mb-8">
        <EnvelopeIcon className="w-10 h-10 text-gray-900" />
        <h1 className="text-3xl font-bold">Newsletters de IA</h1>
      </div>
      <ExpandableContent />
      <h2 className="text-2xl font-bold mb-6 text-black">Melhores newsletters de IA</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {newsletters.map((newsletter) => (
          <a
            key={newsletter.nome}
            href={newsletter.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white rounded-xl shadow hover:shadow-lg transition p-5 border border-gray-100"
          >
            <h2 className="font-semibold text-lg mb-1">{newsletter.nome}</h2>
            <div className="text-gray-500 text-sm">{newsletter.descricao}</div>
          </a>
        ))}
      </div>
          <FAQSection />
    </main>
  );
}




