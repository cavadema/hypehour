import FAQSection from "./FAQSection";
import ComparativoFerramentas from "./ComparativoFerramentas";
import ComoEscolher from "./ComoEscolher";
import ProTips from "./ProTips";
import { BuildingOffice2Icon } from "@heroicons/react/24/solid";
import Link from "next/link";
import ExpandableContent from "./ExpandableContent";
import CategoryPageSchema from "@/app/components/CategoryPageSchema";
import ToolCard from "@/app/components/ToolCard";

export const metadata = {
    title: "IA para Arquitetura - Ferramentas de Inteligência Artificial para Projetos",
    description: "Descubra ferramentas de IA para arquitetura: renderização, modelagem 3D e design generativo.",
    alternates: {
        canonical: 'https://www.hypehour.com.br/ia-para-arquitetura',
    },
  openGraph: {
    title: "IA para Arquitetura - Ferramentas de Inteligência Artificial para Projetos",
    description: "Descubra ferramentas de IA para arquitetura: renderização, modelagem 3D e design generativo.",
    url: "https://www.hypehour.com.br/ia-para-arquitetura",
    siteName: 'Hypehour',
    images: [{ url: 'https://www.hypehour.com.br/logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "IA para Arquitetura - Ferramentas de Inteligência Artificial para Projetos",
    description: "Descubra ferramentas de IA para arquitetura: renderização, modelagem 3D e design generativo.",
    images: ['https://www.hypehour.com.br/logo.png'],
    creator: '@hypehourbr',
  },
};

const ferramentas = [
    {
        nome: "Archivinci",
        url: "https://www.archivinci.com/",
        descricao: "Plataforma de IA para gerar visualizações e conceitos arquitetônicos automaticamente.",
    },
    {
        nome: "Redraw",
        url: "https://www.redraw.pro/",
        descricao: "Transforme seus esboços em renderizações fotorrealistas em segundos.",
    },
    {
        nome: "PromeAI",
        url: "https://www.promeai.pro/pt/ai-architecture-generator",
        descricao: "Gerador de arquitetura com IA para criar designs e renderizações impressionantes.",
    },
    {
        nome: "Leonardo AI",
        url: "/ferramentas/leonardo-ai",
        descricao: "Crie ativos de arquitetura e designs conceituais com ferramentas avançadas de imagem generativa.",
    },
    {
        nome: "Project Dream",
        url: "https://www.pulze.io/products/project-dream",
        descricao: "Assistente de design arquitetônico que ajuda a visualizar e iterar projetos rapidamente.",
    },
    {
        nome: "Dzine",
        url: "/ferramentas/dzine",
        descricao: "Plataforma de design generativo para estilizar e criar variações de projetos arquitetônicos.",
    },
    {
        nome: "Architechtures",
        url: "https://architechtures.com",
        descricao: "Ferramenta de design de edifícios residenciais assistida por IA para otimizar o planejamento.",
    },
    {
        nome: "Finch",
        url: "https://www.finch3d.com/",
        descricao: "Otimize plantas baixas e gere opções de layout com algoritmos generativos.",
    },
    {
        nome: "ArkDesign",
        url: "https://arkdesign.ai/",
        descricao: "Otimize esquemas de apartamentos e avalie a viabilidade de terrenos com IA.",
    },
    {
        nome: "Luma",
        url: "https://lumalabs.ai/",
        descricao: "Capture e crie modelos 3D fotorrealistas a partir de vídeos com NeRF e Gaussian Splatting.",
    },
    {
        nome: "Maket",
        url: "https://www.maket.ai/",
        descricao: "Gere plantas baixas residenciais e explore estilos de zoneamento instantaneamente.",
    },
    {
        nome: "Stability",
        url: "https://stability.ai/stable-image",
        descricao: "Modelos de geração de imagem poderosos para conceptualização e texturização arquitetônica.",
    },
    {
        nome: "Archicad AI Visualizer",
        url: "https://www.graphisoft.com/en-br/plans-and-products/ai-visualizer",
        descricao: "Integração de IA no Archicad para gerar visualizações artísticas de seus modelos BIM.",
    },
    {
        nome: "Kaedim",
        url: "https://www.kaedim3d.com/",
        descricao: "Transforme imagens 2D em modelos 3D prontos para uso em CAD e renderização.",
    },
    {
        nome: "Arcway",
        url: "https://arcway.ai/",
        descricao: "IA para análise e planejamento de projetos arquitetônicos.",
    },
    {
        nome: "3DRoomDesign.ai",
        url: "https://3droomdesign.ai/pt/floor-plan-to-3d",
        descricao: "Converte planta baixa 2D em modelo 3D editável no navegador, com móveis, materiais e iluminação, em português. Bom para estudar o layout, mas não substitui projeto executivo; a conversão com IA consome créditos variáveis. Editor 2D manual gratuito.",
    },
];

export default function IaParaArquitetura() {
    return (
        <main className="max-w-6xl mx-auto py-10 px-4">
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">IA para Arquitetura</span>
      </nav>
            <div className="flex items-center gap-3 mb-8">
                <BuildingOffice2Icon className="w-10 h-10 text-gray-900" />
                <h1 className="text-3xl font-bold">IA para Arquitetura</h1>
            </div>

            <ExpandableContent />

            <h2 className="text-2xl font-bold mb-6 text-black">Melhores ferramentas de IA para Arquitetura</h2>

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
        title="IA para Arquitetura - Ferramentas de Inteligência Artificial para Projetos"
        description="Descubra ferramentas de IA para arquitetura: renderização, modelagem 3D e design generativo."
        canonicalUrl="https://www.hypehour.com.br/ia-para-arquitetura"
        ferramentas={ferramentas}
      />
    </main>
    );
}
