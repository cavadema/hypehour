import { MusicalNoteIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import FAQSection from "./FAQSection";
import CategoryPageSchema from "@/app/components/CategoryPageSchema";
import ToolCard from "@/app/components/ToolCard";

const ferramentas = [
    {
        nome: "Freebeat",
        url: "https://freebeat.ai/pt",
        descricao: "Cria videoclipes sincronizando música com animações automaticamente e gera vídeos a partir de texto e imagens.",
    },
    {
        nome: "Songburst",
        url: "https://www.songburst.ai/",
        descricao: "Crie músicas únicas com IA a partir de texto.",
    },

    {
        nome: "Suno",
        url: "/ferramentas/suno",
        descricao: "Crie músicas completas com vocais e instrumentais usando IA.",
    },
    {
        nome: "Veena",
        url: "https://www.veena.studio/pt-br/fazer-musica-com-ia",
        descricao: "DAW com IA no navegador, com um produtor musical integrado (CoProducer) que monta batidas, acordes, melodia e arranjo como faixas editáveis, com multipista, piano roll, mixer e exportação em WAV e stems. Recanta a sua própria voz em mais de 700 vozes (dobra, oitava ou harmonia), tem colaboração em tempo real por link e abre no celular. Plano gratuito e Pro por US$ 20/mês.",
    },
    {
        nome: "BeatMusic",
        url: "https://beatmusic.ai/",
        descricao: "Gerador de músicas com IA que transforma uma ideia, um clima ou a sua letra em canções com vocais, e também faz covers, instrumentais e separação de faixas. Tem plano gratuito.",
    },
    {
        nome: "Udio",
        url: "https://www.udio.com/",
        descricao: "Plataforma de criação musical com alta fidelidade e controle criativo.",
    },
    {
        nome: "Stable Audio",
        url: "https://stableaudio.com/",
        descricao: "Geração de música e efeitos sonoros de alta qualidade pela Stability AI.",
    },
    {
        nome: "ElevenLabs Voice Design",
        url: "https://elevenlabs.io/voice-design",
        descricao: "Crie vozes únicas e realistas para seus projetos de áudio.",
    },
    {
        nome: "AIVA",
        url: "https://www.aiva.ai/",
        descricao: "Compositor de música clássica e trilhas sonoras com inteligência artificial.",
    },
    {
        nome: "Soundraw",
        url: "https://soundraw.io/",
        descricao: "Gerador de música livre de royalties para criadores de conteúdo.",
    },
    {
        nome: "Boomy",
        url: "https://boomy.com/",
        descricao: "Crie músicas originais em segundos e publique nas plataformas de streaming.",
    },
    {
        nome: "Kits.AI",
        url: "https://www.kits.ai/pt/",
        descricao: "Transforme sua voz com IA ou crie vozes sintéticas de alta qualidade para suas produções.",
    },
    {
        nome: "iZotope",
        url: "https://www.izotope.com/",
        descricao: "Ferramentas inteligentes de mixagem, masterização e reparo de áudio assistidas por IA.",
    },
    {
        nome: "Loudly",
        url: "https://www.loudly.com/",
        descricao: "Crie e personalize músicas royalty-free com IA para vídeos e projetos criativos.",
    },
    {
        nome: "Amper Music",
        url: "https://www.ampermusic.com/",
        descricao: "Crie trilhas sonoras originais e personalizáveis em segundos com IA.",
    },
    {
        nome: "Deepgram",
        url: "https://deepgram.com/product/voice-agent-api",
        descricao: "API de agentes de voz com IA para transcrição e síntese de fala em tempo real.",
    },
    {
        nome: "ACE Studio",
        url: "https://acestudio.ai/",
        descricao: "Estúdio de IA para criar vozes sintéticas realistas e personalizar tons de áudio.",
    },
    {
        nome: "Moises",
        url: "https://studio.moises.ai/",
        descricao: "Criação, edição e produção musical profissional diretamente no navegador, gerando e manipulando instrumentos e faixas com inteligência de contexto.",
    },
    {
        nome: "Aiode",
        url: "https://aiode.com/",
        descricao: "Criar e controlar “músicos virtualizados” que ouvem, adaptam e tocam com sua música, exportando stems profissionais prontos para DAWs.",
    },
    {
        nome: "Minimax Audio",
        url: "https://www.minimax.io/audio",
        descricao: "IA em nuvem para gerar vozes ultra-realistas e clonagem de áudio natural.",
    },
    {
        nome: "Meta SAM Audio",
        url: "https://ai.meta.com/samaudio/",
        descricao: "Modelo de áudio da Meta para separar fontes e gerar sons com alta fidelidade.",
    },
    {
        nome: "Nafy AI",
        url: "https://nafy.ai/",
        descricao: "Gerador de música com IA gratuito que transforma texto ou letras em músicas completas, cria covers com IA, vozes cantadas e vídeos cantando, direto no navegador.",
    },
];

export const metadata = {
    title: "Ferramentas de Inteligência Artificial para Música",
    description: "Descubra as melhores ferramentas de inteligência artificial para criação e edição de música e áudio.",
    alternates: {
        canonical: 'https://www.hypehour.com.br/ia-para-musica',
    },
  openGraph: {
    title: "Ferramentas de Inteligência Artificial para Música",
    description: "Descubra as melhores ferramentas de inteligência artificial para criação e edição de música e áudio.",
    url: "https://www.hypehour.com.br/ia-para-musica",
    siteName: 'Hypehour',
    images: [{ url: 'https://www.hypehour.com.br/logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ferramentas de Inteligência Artificial para Música",
    description: "Descubra as melhores ferramentas de inteligência artificial para criação e edição de música e áudio.",
    images: ['https://www.hypehour.com.br/logo.png'],
    creator: '@hypehourbr',
  },
};


export default function IaParaMusica() {
    return (
        <main className="max-w-6xl mx-auto py-10 px-4">
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">IA para Música</span>
      </nav>
            <div className="flex items-center gap-3 mb-8">
                <MusicalNoteIcon className="w-10 h-10 text-gray-900" />
                <h1 className="text-3xl font-bold">IA para Música</h1>
            </div>
      <p className="mb-8 text-gray-600">
        Descubra as melhores ferramentas de inteligência artificial para criação, edição e geração de música e áudio.
      </p>
            <h2 className="text-2xl font-bold mb-6 text-black">Melhores ferramentas de IA para Música</h2>
            <div className="grid gap-6 sm:grid-cols-2">
                {ferramentas.map((ferramenta) => (
                    <ToolCard key={ferramenta.nome} nome={ferramenta.nome} url={ferramenta.url} descricao={ferramenta.descricao} />
                ))}
            </div>
            <FAQSection />
    
      <CategoryPageSchema
        title="Ferramentas de Inteligência Artificial para Música"
        description="Descubra as melhores ferramentas de inteligência artificial para criação e edição de música e áudio."
        canonicalUrl="https://www.hypehour.com.br/ia-para-musica"
        ferramentas={ferramentas}
      />
    </main>
    );
}
