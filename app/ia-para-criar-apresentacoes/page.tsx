import { PresentationChartLineIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import FAQSection from "./FAQSection";
import CategoryPageSchema from "@/app/components/CategoryPageSchema";
import ToolCard from "@/app/components/ToolCard";

const ferramentas = [
    {
        nome: "GenPPT",
        url: "https://genppt.com/",
        descricao: "Gere apresentações de slides profissionais instantaneamente com o poder da inteligência artificial.",
    },
    {
        nome: "Napkin AI",
        url: "https://www.napkin.ai/",
        descricao: "Transforme textos e ideias em diagramas, fluxogramas e visuais profissionais instantaneamente com IA.",
    },
    {
        nome: "SlideWhisper",
        url: "https://www.slidewhisper.com/",
        descricao: "Transforme conversas e áudios em apresentações completas e documentos estruturados com IA.",
    },
    {
        nome: "Slides AI",
        url: "https://www.slidesai.io/pt",
        descricao: "Crie apresentações profissionais em segundos a partir de texto com IA generativa.",
    },
    {
        nome: "Genspark",
        url: "https://www.genspark.ai/",
        descricao: "Crie apresentações impressionantes a partir de prompts simples com IA generativa.",
    },
    {
        nome: "Presentations.ai",
        url: "https://www.presentations.ai/",
        descricao: "Plataforma de design de apresentações focada em empresas e colaboração em tempo real.",
    },
    {
        nome: "AiPPT",
        url: "https://www.aippt.com/pt/",
        descricao: "Gerador de PPTs com inteligência artificial que transforma tópicos em slides prontos.",
    },
    {
        nome: "Gamma",
        url: "/ferramentas/gamma",
        descricao: "Crie apresentações, documentos e páginas da web visualmente impressionantes com IA.",
    },
    {
        nome: "SlidesGO",
        url: "/ferramentas/slidesgo",
        descricao: "Modelos de slides criativos e gerador de apresentações com IA integrado.",
    },
    {
        nome: "Smallppt",
        url: "/ferramentas/smallppt",
        descricao: "Ferramentas de IA para criar, editar e otimizar apresentações em PowerPoint.",
    },
    {
        nome: "DeckRobot",
        url: "https://www.deckrobot.com/",
        descricao: "Automação de design para PowerPoint que formata slides corporativos em segundos.",
    },
    {
        nome: "Decktopus",
        url: "https://www.decktopus.com/",
        descricao: "Gerador de apresentações com IA que cria slides, roteiros e imagens automaticamente.",
    },
    {
        nome: "Slidebean",
        url: "https://slidebean.com/",
        descricao: "IA para criar pitch decks profissionais e apresentações para startups.",
    },
    {
        nome: "Beautiful.ai",
        url: "https://www.beautiful.ai/",
        descricao: "Software de apresentação que usa IA para ajustar o design dos slides automaticamente.",
    },
    {
        nome: "Visme",
        url: "/ferramentas/visme",
        descricao: "Ferramenta tudo-em-um para criar apresentações, infográficos e conteúdos visuais com IA.",
    },
    {
        nome: "Tome",
        url: "https://tome.app/",
        descricao: "Crie apresentações narrativas e interativas com IA em segundos.",
    },
    {
        nome: "Pitch",
        url: "https://pitch.com/",
        descricao: "Software de apresentação colaborativo com recursos de IA para equipes modernas.",
    },
    {
        nome: "Zoho Show",
        url: "https://www.zoho.com/pt-br/show/",
        descricao: "Ferramenta de apresentação online com design inteligente e colaboração.",
    },
];

export const metadata = {
    title: "Inteligência Artificial para Criar Apresentações e Slides",
    description: "Descubra as melhores ferramentas de IA para criar apresentações, slides e pitch decks automaticamente.",
    alternates: {
        canonical: "https://www.hypehour.com.br/ia-para-criar-apresentacoes",
    },
  openGraph: {
    title: "Inteligência Artificial para Criar Apresentações e Slides",
    description: "Descubra as melhores ferramentas de IA para criar apresentações, slides e pitch decks automaticamente.",
    url: "https://www.hypehour.com.br/ia-para-criar-apresentacoes",
    siteName: 'Hypehour',
    images: [{ url: 'https://www.hypehour.com.br/logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Inteligência Artificial para Criar Apresentações e Slides",
    description: "Descubra as melhores ferramentas de IA para criar apresentações, slides e pitch decks automaticamente.",
    images: ['https://www.hypehour.com.br/logo.png'],
    creator: '@hypehourbr',
  },
};


export default function IaParaCriarApresentacoes() {
    return (
        <main className="max-w-6xl mx-auto py-10 px-4">
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">IA para Criar Apresentações</span>
      </nav>
            <div className="flex items-center gap-3 mb-8">
                <PresentationChartLineIcon className="w-10 h-10 text-gray-900" />
                <h1 className="text-3xl font-bold">IA para Criar Apresentações</h1>
            </div>
      <p className="mb-8 text-gray-600">
        Ferramentas de inteligência artificial que transformam ideias em apresentações visuais impactantes em poucos minutos.
      </p>
            <h2 className="text-2xl font-bold mb-6 text-black">Melhores ferramentas de IA para Criar Apresentações</h2>
            <div className="grid gap-6 sm:grid-cols-2">
                {ferramentas.map((ferramenta) => (
                    <ToolCard key={ferramenta.nome} nome={ferramenta.nome} url={ferramenta.url} descricao={ferramenta.descricao} />
                ))}
            </div>
            <FAQSection />
    
      <CategoryPageSchema
        title="Inteligência Artificial para Criar Apresentações e Slides"
        description="Descubra as melhores ferramentas de IA para criar apresentações, slides e pitch decks automaticamente."
        canonicalUrl="https://www.hypehour.com.br/ia-para-criar-apresentacoes"
        ferramentas={ferramentas}
      />
    </main>
    );
}
