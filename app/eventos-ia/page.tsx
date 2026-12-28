import FAQSection from "./FAQSection";
import ExpandableContent from "./ExpandableContent";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

type Evento = { nome: string; data: string; local: string; url: string; descricao: string };

const eventosBrasil: Evento[] = [
    {
        nome: "WITSA Global AI Summit",
        data: "16 e 17 de fevereiro de 2027",
        local: "Fairmont Rio, Rio de Janeiro",
        url: "https://doity.com.br/aisummitrio2027",
        descricao: "Encontro internacional sobre inteligência artificial, com inscrições pela Doity.",
    },
    {
        nome: "GITEX AI Latam",
        data: "16 e 17 de março de 2027",
        local: "Distrito Anhembi, São Paulo",
        url: "https://gitexailatam.com/",
        descricao: "Primeira edição latino-americana da GITEX, a feira de tecnologia e IA de Dubai.",
    },
    {
        nome: "AI Executive Summit",
        data: "13 de abril de 2027",
        local: "WTC Events Center, São Paulo",
        url: "https://www.sympla.com.br/evento/ai-executive-summit-2027/3641661",
        descricao: "Um dia de conteúdo sobre IA nos negócios, voltado a executivos e lideranças.",
    },
    {
        nome: "AI Festival (StartSe)",
        data: "12 e 13 de maio de 2027",
        local: "Pro Magno, São Paulo",
        url: "https://pages.startse.com/ai-festival",
        descricao: "Festival de IA da StartSe com palestras e networking, e transmissão das palestras pelo app.",
    },
    {
        nome: "AI Cities Summit Latam",
        data: "20 e 21 de maio de 2027",
        local: "Sheraton Grand Rio, Rio de Janeiro",
        url: "https://www.datacenterdynamics.com/en/marketwatch/infraxmedia-launches-latin-american-edition-of-ai-cities/",
        descricao: "Focado na infraestrutura para IA: data centers, energia e políticas públicas.",
    },
    {
        nome: "Web Summit Rio",
        data: "14 a 17 de junho de 2027",
        local: "Riocentro, Rio de Janeiro",
        url: "https://rio.websummit.com/pt-br/",
        descricao: "Conferência de tecnologia e startups, com a inteligência artificial entre os temas.",
    },
    {
        nome: "AI Brasil Experience",
        data: "27 de outubro de 2027",
        local: "São Paulo, local a definir",
        url: "https://doity.com.br/ai-brasil-experience-2027",
        descricao: "Evento da comunidade AI Brasil sobre o uso de inteligência artificial nas empresas.",
    },
];

const eventosExterior: Evento[] = [
    {
        nome: "HumanX",
        data: "8 a 10 de março de 2027",
        local: "Mandalay Bay, Las Vegas",
        url: "https://www.humanx.co/",
        descricao: "Conferência de IA para líderes e tomadores de decisão.",
    },
    {
        nome: "SuperAI London",
        data: "26 e 27 de maio de 2027",
        local: "Olympia, Londres",
        url: "https://www.superai.com/",
        descricao: "Edição de Londres da SuperAI, conferência global de inteligência artificial.",
    },
    {
        nome: "The AI Summit London",
        data: "9 e 10 de junho de 2027",
        local: "Tobacco Dock, Londres",
        url: "https://london.theaisummit.com/",
        descricao: "Aplicações comerciais de IA para empresas em todos os estágios de adoção.",
    },
    {
        nome: "Ai4",
        data: "2 a 5 de agosto de 2027",
        local: "The Venetian, Las Vegas",
        url: "https://ai4.com/",
        descricao: "Aplicações práticas de IA para empresas de diferentes setores.",
    },
    {
        nome: "SuperAI Singapore",
        data: "8 e 9 de setembro de 2027",
        local: "Marina Bay Sands, Singapura",
        url: "https://www.superai.com/",
        descricao: "Edição asiática da SuperAI, com empresas, investidores e pesquisadores.",
    },
    {
        nome: "World Summit AI",
        data: "6 e 7 de outubro de 2027",
        local: "Taets Art & Event Park, Amsterdã",
        url: "https://worldsummit.ai/",
        descricao: "Reúne empresas, startups e pesquisadores do ecossistema global de IA.",
    },
    {
        nome: "The AI Conference",
        data: "12 a 14 de outubro de 2027",
        local: "Moscone West, São Francisco",
        url: "https://aiconference.com/",
        descricao: "Conferência técnica para quem desenvolve, pesquisa e lidera projetos de IA.",
    },
];

const eventosSemData: Evento[] = [
    {
        nome: "IA Conference Brasil",
        data: "Data a confirmar",
        local: "São Paulo",
        url: "https://www.iaconferencebrasil.com.br/",
        descricao: "A edição 2027 já foi anunciada e tem lista de espera aberta.",
    },
    {
        nome: "AI Summit Brasil",
        data: "Data a confirmar",
        local: "Brasil",
        url: "https://aisummit.org.br/",
        descricao: "Evento itinerante com etapas em diferentes cidades ao longo do ano.",
    },
    {
        nome: "Lovable Day",
        data: "Data a confirmar",
        local: "Florianópolis",
        url: "https://www.lovableday.com.br/",
        descricao: "Evento presencial da comunidade Lovable no Brasil.",
    },
    {
        nome: "AI Festival Brasil",
        data: "Data a confirmar",
        local: "Brasil",
        url: "https://aifestival.com.br/",
        descricao: "Festival brasileiro sobre IA aplicada aos negócios.",
    },
];

function ListaEventos({ titulo, eventos }: { titulo: string; eventos: Evento[] }) {
    return (
        <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-black">{titulo}</h2>
            <div className="grid gap-6 sm:grid-cols-2">
                {eventos.map((evento) => (
                    <a
                        key={evento.nome}
                        href={evento.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-white rounded-xl shadow hover:shadow-lg transition p-5 border border-gray-100"
                    >
                        <h3 className="font-semibold text-lg mb-1">{evento.nome}</h3>
                        <p className="text-sm font-medium text-gray-900">{evento.data}</p>
                        <p className="text-sm text-gray-700 mb-2">{evento.local}</p>
                        <p className="text-gray-500 text-sm">{evento.descricao}</p>
                    </a>
                ))}
            </div>
        </section>
    );
}

export const metadata = {
    title: "Eventos de Inteligência Artificial 2027 - Brasil e Mundo",
    description: "Agenda de eventos de IA em 2027 no Brasil e no mundo, com datas e locais. Conferências, summits e festivais de inteligência artificial.",
    alternates: {
        canonical: 'https://www.hypehour.com.br/eventos-ia',
    },
  openGraph: {
    title: "Eventos de Inteligência Artificial 2027 - Brasil e Mundo",
    description: "Agenda de eventos de IA em 2027 no Brasil e no mundo, com datas e locais. Conferências, summits e festivais de inteligência artificial.",
    url: "https://www.hypehour.com.br/eventos-ia",
    siteName: 'Hypehour',
    images: [{ url: 'https://www.hypehour.com.br/logo.png' }],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Eventos de Inteligência Artificial 2027 - Brasil e Mundo",
    description: "Agenda de eventos de IA em 2027 no Brasil e no mundo, com datas e locais. Conferências, summits e festivais de inteligência artificial.",
    images: ['https://www.hypehour.com.br/logo.png'],
    creator: '@hypehourbr',
  },
};

export default function EventosIA() {
    return (
        <main className="max-w-6xl mx-auto py-10 px-4">
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">Eventos de IA</span>
      </nav>

            <div className="flex items-center gap-3 mb-8">
                <SparklesIcon className="w-10 h-10 text-gray-900" />
                <h1 className="text-3xl font-bold">Eventos de IA em 2027</h1>
            </div>
            <p className="mb-8 text-gray-600">
                Agenda com os principais eventos de inteligência artificial de 2027 no Brasil e no exterior, em ordem de data. Confirme data e local no site do evento antes de comprar ingresso ou passagem.
            </p>

            <ListaEventos titulo="Eventos de IA no Brasil em 2027" eventos={eventosBrasil} />
            <ListaEventos titulo="Eventos de IA no exterior em 2027" eventos={eventosExterior} />
            <ListaEventos titulo="Ainda sem data para 2027" eventos={eventosSemData} />

            <ExpandableContent />
              <FAQSection />
    </main>
    );
}
