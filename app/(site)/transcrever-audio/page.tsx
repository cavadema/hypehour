import ExpandableContent from "./ExpandableContent";
import { MicrophoneIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import FAQSection from "./FAQSection";
import ComparativoFerramentas from "./ComparativoFerramentas";
import ComoEscolher from "./ComoEscolher";
import ProTips from "./ProTips";
import CategoryPageSchema from "@/app/components/CategoryPageSchema";
import ToolCard from "@/app/components/ToolCard";

export const metadata = {
  title: "Inteligência Artificial para Transcrever áudio",
  description: "As melhores ferramentas de IA para transcrever áudio em texto com precisão e rapidez.",
  alternates: {
    canonical: 'https://www.hypehour.com.br/transcrever-audio',
  },
  openGraph: {
    title: "Inteligência Artificial para Transcrever áudio",
    description: "As melhores ferramentas de IA para transcrever áudio em texto com precisão e rapidez.",
    url: "https://www.hypehour.com.br/transcrever-audio",
    siteName: 'Hypehour',
    images: [{ url: 'https://www.hypehour.com.br/logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Inteligência Artificial para Transcrever áudio",
    description: "As melhores ferramentas de IA para transcrever áudio em texto com precisão e rapidez.",
    images: ['https://www.hypehour.com.br/logo.png'],
    creator: '@hypehourbr',
  },
};

const ferramentas = [
  { nome: "TurboScribe", url: "/ferramentas/turboscribe", descricao: "Transcrição de áudio com IA baseada no Whisper da OpenAI em 98+ idiomas, com diarização de falantes e exportação em SRT." },
  {
    nome: "Hume AI",
    url: "https://www.hume.ai/",
    descricao: "IA com inteligência emocional que oferece vozes expressivas e entende o contexto emocional das conversas.",
  },
  {
    nome: "Voices.com",
    url: "https://www.voices.com/",
    descricao: "Mercado líder para encontrar e contratar dubladores profissionais e gerar vozes com IA eticamente licenciadas.",
  },
  {
    nome: "Inworld",
    url: "https://inworld.ai/",
    descricao: "Crie personagens de IA e NPCs inteligentes com personalidades profundas, vozes e inteligência narrativa.",
  },
  {
    nome: "Dibur2text",
    url: "https://dibur2text.app/",
    descricao: "Ferramenta de IA para transcrever áudios do WhatsApp e outras plataformas de forma rápida e privada.",
  },
  { nome: "SlideWhisper", url: "https://www.slidewhisper.com/", descricao: "Transforme conversas e áudios em apresentações completas e documentos estruturados com IA." },
  { nome: "Letterly", url: "https://letterly.app/", descricao: "Transforme fala em texto estruturado, notas, emails e posts sociais com IA." },
  { nome: "Speechmatics", url: "https://www.speechmatics.com/", descricao: "Tecnologia de fala IA líder para transcrição, tradução e TTS com precisão empresarial." },
  { nome: "Riverside", url: "https://riverside.fm/", descricao: "Plataforma de gravação e transcrição com IA para podcasts e vídeos profissionais." },
  { nome: "Speechify", url: "/ferramentas/speechify", descricao: "Plataforma de IA para transcrição e conversão de texto em áudio com vozes naturais." },
  { nome: "Wisprflow", url: "/ferramentas/wisprflow", descricao: "Transcrição automática de áudio com IA para fluxos de trabalho profissionais." },
  { nome: "Willow", url: "/ferramentas/willow", descricao: "Ferramenta de transcrição de voz com IA para criar textos precisos." },
  { nome: "Aquavoice", url: "https://aquavoice.com/", descricao: "Solução de IA para transcrição e análise de áudio em tempo real." },
  { nome: "Talktastic", url: "https://talktastic.com/", descricao: "Transcrição inteligente de conversas e reuniões com IA." },
  { nome: "VibeVoice", url: "https://microsoft.github.io/VibeVoice/", descricao: "Projeto da Microsoft para transcrição e síntese de voz com IA." },
  { nome: "Superwhisper", url: "https://superwhisper.com/", descricao: "Transcrição rápida e precisa de áudio para texto com tecnologia avançada." },
  { nome: "Better Dictation", url: "https://betterdictation.com/", descricao: "Ditado e transcrição aprimorados com inteligência artificial." },
  { nome: "Monologue", url: "https://www.monologue.to/", descricao: "Ferramenta de IA para transcrever monólogos e apresentações." },
  { nome: "Liquid AI LFM2 Audio", url: "https://www.liquid.ai/blog/lfm2-audio-an-end-to-end-audio-foundation-model", descricao: "Modelo de fundação de áudio end-to-end da Liquid AI para transcrição e análise." },
  { nome: "Vidnoz Text to Speech", url: "https://pt.vidnoz.com/text-to-speech.html", descricao: "Conversor de texto em áudio com vozes realistas em português." },
  { nome: "Sonix", url: "https://sonix.ai/pt", descricao: "Transcrição automática de áudio e vídeo em português com alta precisão." },
  { nome: "Notta", url: "https://www.notta.ai/pl/landing-page/audio-to-text", descricao: "Converte áudio em texto rapidamente com IA avançada." },
  { nome: "ScreenApp", url: "https://screenapp.io/pt/features/meeting-minutes-generator", descricao: "Gerador de atas de reunião a partir de áudio com IA." },
  { nome: "Speechma", url: "/ferramentas/speechma", descricao: "Plataforma de IA para converter texto em voz realista e transcrever áudio em texto com suporte a mais de 50 idiomas." },
{
    nome: "Audio Cleaner",
    url: "https://audiocleaner.io/",
    descricao: "Reduz ruído de fundo e eco de gravações, com comparação antes/depois e exportação em WAV ou MP3. O teste gratuito rende cerca de 1 minuto e o áudio é processado em nuvem de terceiros — evite enviar gravações sensíveis.",
},
{
    nome: "Pepys Transcribe",
    url: "https://pepys.co/pt-br",
    descricao: "Transcreve gravações de entrevistas, reuniões e podcasts a partir de arquivo ou link, com marcações de tempo e exportação em texto e legendas (SRT/VTT). Aceita português, dá 60 minutos grátis no cadastro sem cartão e depois cobra pré-pago, de US$ 0,85 a US$ 1,25 por hora, sem assinatura. Não treina com o seu áudio e apaga a gravação original em cerca de 30 dias.",
},
{
    nome: "VidFoil AI",
    url: "https://vidfoil.app/",
    descricao: "Extrai legendas embutidas na imagem do vídeo e converte vídeos ou links do YouTube em transcrição e notas estruturadas em Markdown para Notion e Obsidian, exportando SRT, VTT, ASS ou TXT. Dá 50 créditos sem cadastro para testar e pacotes a partir de US$ 4.",
},
{
    nome: "WhisperAI",
    url: "https://whisperai.com/pt/transcrever-audio-em-texto",
    descricao: "Transcreve áudio em português identificando quem fala, com exportação em Word, PDF e legendas (SRT/VTT) e arquivos de até 5 GB. O plano gratuito dá 5 minutos por mês sem cartão e o Premium custa US$ 14,99/mês por 120 minutos.",
},
];

export default function TranscreverAudio() {
  return (
    <main className="max-w-6xl mx-auto py-10 px-4">
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">Transcrever áudio</span>
      </nav>
      <div className="flex items-center gap-3 mb-8">
        <MicrophoneIcon className="w-10 h-10 text-gray-900" />
        <h1 className="text-3xl font-bold">Transcrever áudio</h1>
      </div>
      <ExpandableContent />
      <h2 className="text-2xl font-bold mb-6 text-black">Melhores ferramentas: Transcrever áudio</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {ferramentas.map((f) => (
          <ToolCard key={f.nome} nome={f.nome} url={f.url} descricao={f.descricao} />
        ))}
      </div>
      <div className="mt-12">
        <ComparativoFerramentas />
      </div>
      <ComoEscolher />
      <ProTips />
      <FAQSection />

      

      <CategoryPageSchema
        title="Inteligência Artificial para Transcrever áudio"
        description="As melhores ferramentas de IA para transcrever áudio em texto com precisão e rapidez."
        canonicalUrl="https://www.hypehour.com.br/transcrever-audio"
        ferramentas={ferramentas}
      />
    </main>
  );
}
