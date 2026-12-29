import ExpandableContent from "./ExpandableContent";
import { PhotoIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import FAQSection from "./FAQSection";
import ComparativoFerramentas from "./ComparativoFerramentas";
import ComoEscolher from "./ComoEscolher";
import ProTips from "./ProTips";
import CategoryPageSchema from "@/app/components/CategoryPageSchema";
import ToolCard from "@/app/components/ToolCard";

const ferramentas = [
  { nome: "ClipDrop", url: "/ferramentas/clipdrop", descricao: "Suite completa de ferramentas de IA para edição de imagens: remoção de fundo, upscaling, limpeza de objetos, remoção de texto e geração de imagens com Stable Diffusion." },
  { nome: "Magnific", url: "/ferramentas/magnific", descricao: "Plataforma de IA para ampliar imagens em alta resolução, reconstruindo detalhes, e também gerar imagens e vídeos." },
  { nome: "InkDesign", url: "https://inkdesign.ai/", descricao: "Gerador de tatuagens com IA que transforma uma ideia em dois conceitos de design, com escolha de estilo e local do corpo, nomes em fontes de tatuagem e exportação em HD ou stencil para levar ao tatuador. Uma geração gratuita sem conta e créditos avulsos." },
  { nome: "Cutout.Pro", url: "/ferramentas/cutout-pro", descricao: "Plataforma de IA para remover fundo, melhorar e ampliar fotos, remover objetos e gerar retratos e vídeos, com versões web, desktop e mobile." },
  { nome: "Thumbfast", url: "/ferramentas/thumbfast", descricao: "Gerador de thumbnails profissionais para YouTube, Instagram e redes sociais com IA otimizadas para cliques." },
  { nome: "Upscayl", url: "/ferramentas/upscayl", descricao: "Upscaler de imagens com IA gratuito e open-source que aumenta a resolução em até 16x, disponível para Windows, Mac e Linux." },
  { nome: "insMind", url: "/ferramentas/insmind", descricao: "Editor de fotos com IA para remover fundos, gerar cenários e criar imagens profissionais de produtos para e-commerce." },
  { nome: "AI Ease", url: "/ferramentas/ai-ease", descricao: "Gerador de headshots profissionais com IA que transforma selfies em fotos de estúdio para LinkedIn e currículo." },
  {
    nome: "Caricature.life",
    url: "https://caricature.life/",
    descricao: "Gere caricaturas divertidas e artísticas a partir de fotos usando inteligência artificial.",
  },
  {
    nome: "BetterShot",
    url: "https://www.bettershot.site/",
    descricao: "IA para gerar e aprimorar fotos com qualidade profissional em segundos.",
  },
  {
    nome: "Seedream 4.5",
    url: "https://replicate.com/bytedance/seedream-4.5",
    descricao: "Modelo de geração de imagem da ByteDance com alta coerência, qualidade fotorealista e controle preciso.",
  },
  {
    nome: "Dzine",
    url: "/ferramentas/dzine",
    descricao: "Ferramenta de design e edição de imagem com IA para criadores, com generative fill, face swap, geração de imagens e edição inteligente em uma interface simples.",
  },
  {
    nome: "Vectr",
    url: "https://vectr.com/",
    descricao: "Editor de gráficos vetoriais gratuito, agora com recursos de IA para gerar e modificar vetores.",
  },
  {
    nome: "Memingo",
    url: "https://memingo.app/",
    descricao: "Gerador de memes com IA gratuito, cria legendas virais e imagens engraçadas instantaneamente.",
  },
  {
    nome: "Flair.ai",
    url: "https://flair.ai/",
    descricao: "Gerador de fotos de produtos para e-commerce com qualidade de estúdio em segundos.",
  },
  {
    nome: "Whisk",
    url: "https://labs.google/fx/pt/tools/whisk",
    descricao: "IA do Google para geração e edição de imagens.",
  },
  {
    nome: "Pixlr",
    url: "https://pixlr.com/",
    descricao: "Editor de imagens online com recursos de IA.",
  },
  {
    nome: "Midjourney",
    url: "/ferramentas/midjourney",
    descricao: "Geração de imagens artísticas por IA via Discord.",
  },
  {
    nome: "DALL·E",
    url: "https://openai.com/dall-e-2",
    descricao: "Geração de imagens realistas a partir de texto.",
  },
  {
    nome: "Stable Diffusion",
    url: "https://stability.ai/",
    descricao: "Modelo open source para geração de imagens.",
  },
  {
    nome: "Adobe Firefly",
    url: "https://www.adobe.com/sensei/generative-ai/firefly.html",
    descricao: "Ferramenta de IA generativa da Adobe para imagens.",
  },
  {
    nome: "Leonardo AI",
    url: "/ferramentas/leonardo-ai",
    descricao: "Geração de imagens criativas com IA.",
  },
  {
    nome: "RunwayML",
    url: "https://runwayml.com/",
    descricao: "Plataforma de IA para criação de vídeos e imagens.",
  },
  {
    nome: "Ideogram",
    url: "/ferramentas/ideogram",
    descricao: "Geração de imagens e textos artísticos por IA.",
  },
  {
    nome: "Canva AI Image Generator",
    url: "https://www.canva.com/ai-image-generator/",
    descricao: "Gere imagens diretamente no Canva usando IA.",
  },
  {
    nome: "Playground AI",
    url: "https://playgroundai.com/",
    descricao: "Criação e edição de imagens com IA de forma colaborativa.",
  },
  {
    nome: "Black Forest Labs",
    url: "https://bfl.ai/",
    descricao: "Modelos avançados de geração de imagens com IA, criadores do FLUX.",
  },
  {
    nome: "Nano banana pro",
    url: "https://gemini.google/pt/overview/image-generation/?hl=pt-PT",
    descricao: "Ferramenta de geração de imagens do Google com modelos Gemini.",
  },
  {
    nome: "X-design",
    url: "https://www.x-design.com/",
    descricao: "Plataforma de design com IA para criação e edição de imagens profissionais.",
  },
  {
    nome: "Seedream Bytedance",
    url: "https://seed.bytedance.com/en/seedream4_5",
    descricao: "Modelo de geração de imagens da ByteDance com alta qualidade e controle criativo.",
  },
  {
    nome: "Kling Avatar",
    url: "https://app.klingai.com/global/ai-human/image/new",
    descricao: "Crie avatares realistas e personalizados com IA da Kling.",
  },
  {
    nome: "Lovart",
    url: "https://www.lovart.ai/pt",
    descricao: "O primeiro agente de design do mundo que automatiza toda a jornada do design com IA.",
  },
  {
    nome: "Vertical Studio",
    url: "https://app.verticalstudio.ai/stream",
    descricao: "Plataforma all-in-one para acessar múltiplos modelos de IA para texto, imagem, vídeo e áudio.",
  },
  {
    nome: "HeyGen",
    url: "/ferramentas/heygen",
    descricao: "Crie vídeos com avatares de IA e traduções automáticas em múltiplos idiomas.",
  },
  {
    nome: "Higgsfield",
    url: "/ferramentas/higgsfield",
    descricao: "Plataforma de geração de imagens e vídeos com IA de alta qualidade.",
  },
  {
    nome: "Mosaic",
    url: "https://www.topazlabs.com/mosaic",
    descricao: "Usa inteligência artificial para trazer de volta detalhes, remover danos e dar nova vida a imagens antigas.",
  },
  {
    nome: "Unicorn Studio",
    url: "https://www.unicorn.studio/",
    descricao: "Crie efeitos WebGL e experiências visuais interativas sem código para sites.",
  },
  {
    nome: "Photo Genius",
    url: "https://www.genspark.ai/photo_genius",
    descricao: "Ferramenta com IA para gerar e aprimorar fotos criativas com ajustes inteligentes.",
  },
  {
    nome: "Krea",
    url: "/ferramentas/krea",
    descricao: "Plataforma com IA para criar e explorar imagens geradas por IA em tempo real.",
  },
  {
    nome: "Illustrate AI",
    url: "https://designbundles.net/illustrate-ai",
    descricao: "Transforma instruções em obras de arte de alta resolução e com licença comercial.",
  },
  {
    nome: "No Background Coffee",
    url: "https://www.no-background.coffee/",
    descricao: "Ferramenta gratuita de IA que remove fundos de imagens de forma limpa.",
  }
  ,
  {
    nome: "WAN 2.6",
    url: "https://create.wan.video/generate/video/generate?model=wan2.6",
    descricao: "Modelo multimodal para gerar imagens e vídeos de alta qualidade.",
  },
  {
    nome: "DorLabs",
    url: "https://dorlabs.ai/",
    descricao: "Ferramentas de IA para criação visual e edição de imagens.",
  },
  {
    nome: "Bing Image Creator",
    url: "https://www.bing.com/images/create",
    descricao: "Criador de imagens gratuito da Microsoft usando DALL-E.",
  },
  {
    nome: "Craiyon",
    url: "https://www.craiyon.com/pt",
    descricao: "Gerador de imagens com IA gratuito e acessível.",
  },
  {
    nome: "Artbreeder",
    url: "https://www.artbreeder.com/",
    descricao: "Crie e misture imagens usando IA de forma colaborativa.",
  },
  {
    nome: "BlueWillow",
    url: "https://bluewillow.ai/",
    descricao: "Gerador de imagens com IA gratuito focado em qualidade.",
  },
  {
    nome: "Tripo3D",
    url: "https://www.tripo3d.ai/pt",
    descricao: "Gere modelos 3D a partir de texto ou imagens usando IA.",
  }
  ,
  {
    nome: "Arcads",
    url: "https://www.arcads.ai/",
    descricao: "Crie anúncios e visuais com IA focados em performance.",
  },
  {
    nome: "Creatify",
    url: "https://creatify.ai/br/",
    descricao: "Crie anúncios e vídeos curtos com IA e templates prontos para social.",
  },
  {
    nome: "TRELLIS.2",
    url: "https://microsoft.github.io/TRELLIS.2/",
    descricao: "Imagem → 3D open-source gerando ativos PBR com latentes compactos e alta fidelidade.",
  },
  {
    nome: "I-Scene",
    url: "https://luling06.github.io/I-Scene-project/",
    descricao: "Gerador de cena 3D generalizável que aprende relações espaciais para layouts diversos.",
  },
  {
    nome: "Image Upscaler",
    url: "https://imgupscaler.com/",
    descricao: "Melhore a qualidade de imagens com upscaling inteligente usando IA.",
  },
  {
    nome: "Media.io",
    url: "https://www.media.io/",
    descricao: "Suite de ferramentas de IA para edição, conversão e otimização de mídia.",
  },
  {
    nome: "Fotor",
    url: "https://www.fotor.com/pt/",
    descricao: "Editor de fotos online com recursos avançados de IA para retoques e design.",
  },
  {
    nome: "Stability AI",
    url: "https://stability.ai/",
    descricao: "Modelos de IA open source para geração de imagens e conteúdo visual.",
  },
  {
    nome: "GenImagePro",
    url: "https://genimagepro.com/",
    descricao: "Cria e edita imagens com IA a partir de instruções em linguagem natural, com fluxos prontos para fotografia de produto, photoshoots de moda e imagens para ecommerce.",
  },
  {
    nome: "MangaTranslate",
    url: "https://www.mangatranslate.com/pt/",
    descricao: "Tradutor de mangá e imagens com IA para mais de 100 idiomas, com processamento em lote de capítulos, editor visual completo e API para fluxos de estúdio.",
  },
  {
    nome: "LlamaGen.AI",
    url: "https://llamagen.ai/",
    descricao: "Plataforma de IA para criar quadrinhos e storyboards com personagens reutilizáveis, consistência visual entre cenas e edição de painéis para mangá e webtoon.",
  },
    {
        nome: "SciFig",
        url: "https://scifig.ai",
        descricao: "Plataforma de visualização científica para pesquisadores, estudantes e educadores, com espaços para ilustrações a partir de texto, esboços ou PDFs, gráficos com dados reais e fluxogramas SVG editáveis.",
    },
    {
        nome: "Everygen AI",
        url: "https://everygenai.org/",
        descricao: "Cria imagens e vídeos a partir de texto ou imagens de referência, com escolha de modelo, resolução, duração e enquadramento, e comparação de custos em créditos.",
    },
    {
        nome: "Flux3",
        url: "https://www.flux-3-ai.net/",
        descricao: "Interface independente, sem vínculo com a Black Forest Labs, para criar imagens e vídeos no navegador a partir de texto ou imagens de referência, com plano gratuito de créditos iniciais.",
    },
    {
        nome: "Image Describer",
        url: "https://image-describer.app",
        descricao: "Descreve imagens com IA em vários modos — descrição geral, OCR, texto alternativo e imagem para prompt — com saída em português e sem cadastro. A interface é em inglês e a imagem é processada em serviço de terceiros: não envie conteúdo sensível e confira o resultado.",
    },
    {
        nome: "Raphael AI",
        url: "https://raphael.app/pt",
        descricao: "Reúne vários modelos de imagem e vídeo, como Nano Banana, Seedream, GPT Image, Kling e Veo, numa interface só em português, com remoção de fundo, upscale e edição. Dá para usar grátis sem cadastro e o Pro custa US$ 20/mês ou US$ 144/ano.",
    },
];

export const metadata = {
  title: "Ferramentas de Inteligência Artificial para Imagens",
  description: "Descubra as melhores ferramentas de inteligência artificial para criação, edição e geração de imagens.",
  alternates: {
    canonical: 'https://www.hypehour.com.br/ia-para-imagens',
  },
  openGraph: {
    title: "Ferramentas de Inteligência Artificial para Imagens",
    description: "Descubra as melhores ferramentas de inteligência artificial para criação, edição e geração de imagens.",
    url: "https://www.hypehour.com.br/ia-para-imagens",
    siteName: 'Hypehour',
    images: [{ url: 'https://www.hypehour.com.br/logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ferramentas de Inteligência Artificial para Imagens",
    description: "Descubra as melhores ferramentas de inteligência artificial para criação, edição e geração de imagens.",
    images: ['https://www.hypehour.com.br/logo.png'],
    creator: '@hypehourbr',
  },
};

export default function IaParaImagens() {
  return (
    <main className="max-w-6xl mx-auto py-10 px-4">
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">IA para Imagens</span>
      </nav>
      <div className="flex items-center gap-3 mb-8">
        <PhotoIcon className="w-10 h-10 text-gray-900" />
        <h1 className="text-3xl font-bold">IA para Imagens</h1>
      </div>
      <ExpandableContent />
      <h2 className="text-2xl font-bold mb-6 text-black">Melhores ferramentas de IA para Imagens</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {ferramentas.map((ferramenta) => (
          <ToolCard key={ferramenta.nome} nome={ferramenta.nome} url={ferramenta.url} descricao={ferramenta.descricao} />
        ))}
      </div>
      <div className="mt-12">
        <ComparativoFerramentas />
      </div>
      <ComoEscolher />
      <ProTips />
      <FAQSection />

      <CategoryPageSchema
        title="Ferramentas de Inteligência Artificial para Imagens"
        description="Descubra as melhores ferramentas de inteligência artificial para criação, edição e geração de imagens."
        canonicalUrl="https://www.hypehour.com.br/ia-para-imagens"
        ferramentas={ferramentas}
      />
    </main>
  );
}
