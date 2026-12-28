import { ChevronDownIcon } from "@heroicons/react/24/solid";

const faqs = [
  {
    "q": "O que é IA para design de interiores?",
    "a": "IA para design de interiores são ferramentas que usam inteligência artificial para criar, simular e transformar ambientes internos automaticamente."
  },
  {
    "q": "Para que serve o design de interiores com IA?",
    "a": "Serve para visualizar ambientes, testar estilos e planejar decoração de forma rápida e prática."
  },
  {
    "q": "IA para design de interiores funciona com fotos reais?",
    "a": "Sim. Muitas ferramentas usam fotos reais do ambiente para gerar novos layouts."
  },
  {
    "q": "Existe IA para design de interiores gratuito?",
    "a": "Sim. Algumas ferramentas oferecem versões gratuitas ou testes limitados."
  },
  {
    "q": "IA para design de interiores é indicada para leigos?",
    "a": "Sim. Não é necessário conhecimento técnico em arquitetura ou design."
  },
  {
    "q": "IA para design de interiores substitui um designer profissional?",
    "a": "Não. Ela auxilia no processo criativo, mas não substitui profissionais."
  },
  {
    "q": "Design de interiores com IA é preciso?",
    "a": "É bastante preciso para visualização e inspiração, mas não substitui medições técnicas."
  },
  {
    "q": "IA para design de interiores funciona em português?",
    "a": "Sim. Muitas ferramentas aceitam comandos em português."
  },
  {
    "q": "IA para design de interiores cria projetos completos?",
    "a": "Ela cria visualizações e sugestões de layout, não projetos executivos."
  },
  {
    "q": "IA para design de interiores ajuda a escolher móveis?",
    "a": "Sim. Ela sugere móveis, cores e estilos compatíveis."
  },
  {
    "q": "IA para design de interiores é usada por profissionais?",
    "a": "Sim. Designers usam como apoio criativo e para apresentações."
  },
  {
    "q": "Design de interiores com IA funciona em apartamentos pequenos?",
    "a": "Sim. É muito útil para otimizar espaços reduzidos."
  },
  {
    "q": "IA para design de interiores pode simular reformas?",
    "a": "Sim. É possível visualizar mudanças antes de executar a obra."
  },
  {
    "q": "IA para design de interiores funciona online?",
    "a": "Sim. A maioria das ferramentas funciona via navegador."
  },
  {
    "q": "Vale a pena usar IA para design de interiores?",
    "a": "Sim. Economiza tempo e ajuda a tomar decisões visuais melhores."
  },
  {
    "q": "Qual a melhor IA para design de interiores?",
    "a": "Depende do objetivo, mas ferramentas modernas oferecem ótimas simulações."
  },
  {
    "q": "IA consegue decorar um ambiente automaticamente?",
    "a": "Sim. Basta informar o estilo desejado."
  },
  {
    "q": "Dá para usar IA para design de interiores sem pagar?",
    "a": "Sim. Algumas plataformas oferecem uso gratuito com limitações."
  },
  {
    "q": "IA para design de interiores funciona em casas e apartamentos?",
    "a": "Sim. Ela se adapta a diferentes tipos de imóveis."
  },
  {
    "q": "IA para design de interiores cria plantas baixas?",
    "a": "Geralmente não. O foco é visualização e decoração."
  },
  {
    "q": "IA para design de interiores ajuda em reformas?",
    "a": "Sim. Permite visualizar mudanças antes da execução."
  },
  {
    "q": "Design de interiores com IA é realista?",
    "a": "Sim. As imagens geradas são cada vez mais realistas."
  },
  {
    "q": "IA para design de interiores funciona no celular?",
    "a": "Sim. Muitas ferramentas são mobile-friendly."
  },
  {
    "q": "IA para design de interiores entende estilos específicos?",
    "a": "Sim. Estilos como moderno, minimalista e industrial são comuns."
  },
  {
    "q": "IA para design de interiores pode sugerir paletas de cores?",
    "a": "Sim. Ela gera combinações harmoniosas."
  },
  {
    "q": "IA para design de interiores é útil para imobiliárias?",
    "a": "Sim. É muito usada para staging virtual."
  },
  {
    "q": "IA para design de interiores gera imagens 3D?",
    "a": "Sim. Algumas ferramentas geram visualizações tridimensionais."
  },
  {
    "q": "IA para design de interiores funciona para cozinhas e banheiros?",
    "a": "Sim. É muito usada nesses ambientes."
  },
  {
    "q": "IA para design de interiores substitui softwares profissionais?",
    "a": "Não. Ela complementa softwares técnicos."
  },
  {
    "q": "IA para design de interiores vale a pena para profissionais?",
    "a": "Sim. Aumenta produtividade e melhora apresentações."
  }
];

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
    return (
        <details className="border-b border-gray-200 last:border-0 group" open={index < 5}>
            <summary className="flex w-full items-center justify-between py-4 text-left cursor-pointer list-none focus:outline-none">
                <span className="font-medium text-gray-900">{question}</span>
                <ChevronDownIcon
                    className="h-5 w-5 text-gray-500 transition-transform duration-200 group-open:rotate-180"
                />
            </summary>
            <p className="text-gray-600 leading-relaxed mb-4">{answer}</p>
        </details>
    );
}


export default function FAQSection() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
            }
        }))
    };

    return (
        <div className="mt-12 mb-8">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Perguntas Frequentes sobre IA para Design de Interiores</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden px-6">
                {faqs.map((faq, index) => (
                    <FAQItem
                        key={index}
                        question={faq.q}
                        answer={faq.a}
                        index={index}
                    />
                ))}
            </div>
        </div>
    );
}
