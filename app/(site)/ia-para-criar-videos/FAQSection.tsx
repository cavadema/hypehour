import { ChevronDownIcon } from "@heroicons/react/24/solid";

const faqs = [
  {
    "q": "O que é uma IA para criar vídeos?",
    "a": "É uma ferramenta que usa inteligência artificial para gerar vídeos automaticamente a partir de textos, imagens, áudios ou prompts."
  },
  {
    "q": "Qual a melhor IA para fazer vídeos hoje?",
    "a": "As mais populares são Runway, Pika Labs, Luma Dream Machine e Synthesia, conhecidas pela qualidade e velocidade."
  },
  {
    "q": "IA para criar vídeos funciona apenas com texto?",
    "a": "Não. Ela pode usar texto, imagens, vídeos curtos, narrações, gravações de voz e até referências de estilo."
  },
  {
    "q": "Qual IA para editar vídeos automaticamente?",
    "a": "Ferramentas como Descript, Veed.io e Kapwing utilizam IA para cortes inteligentes, remoção de ruído, transições e montagem automática."
  },
  {
    "q": "IA para legendar vídeos é confiável?",
    "a": "Sim. IAs como Nova AI, CapCut e Veed.io geram legendas automáticas precisas, com tradução integrada e revisão rápida."
  },
  {
    "q": "Existe IA gratuita para criar vídeos?",
    "a": "Sim. CapCut, Pika Labs (limitado), Veed.io Free e invideo.io oferecem planos gratuitos com funcionalidades básicas."
  },
  {
    "q": "IA para fazer vídeos deixa marcas d’água?",
    "a": "Depende da ferramenta. A maioria das versões gratuitas inclui marca d’água."
  },
  {
    "q": "IA para criar vídeos é boa para conteúdo de redes sociais?",
    "a": "Sim. A maioria das IAs gera vídeos otimizados para TikTok, Reels, YouTube Shorts e anúncios."
  },
  {
    "q": "Qual IA transforma texto em vídeo automaticamente?",
    "a": "Runway, Pika Labs, Luma AI e Synthesia permitem criar vídeos completos apenas com prompts."
  },
  {
    "q": "IA para editar vídeos substitui um editor humano?",
    "a": "Não totalmente. Ela acelera tarefas repetitivas, mas não substitui a criatividade profissional."
  },
  {
    "q": "IA para legendar vídeos suporta vários idiomas?",
    "a": "Sim. Muitas oferecem legendagem e tradução automática em dezenas de idiomas."
  },
  {
    "q": "É possível criar vídeos longos com IA?",
    "a": "Sim, mas algumas ferramentas têm limites de duração dependendo do plano."
  },
  {
    "q": "IA para criar vídeos funciona em celular?",
    "a": "Sim, apps como CapCut e Veed.io têm versões mobile com IA integrada."
  },
  {
    "q": "Quais são os tipos de vídeos criados por IA?",
    "a": "A IA pode gerar vídeos animados, realistas, institucionais, narrados, educativos ou publicitários."
  },
  {
    "q": "IA para fazer vídeos pode criar pessoas artificiais (avatars)?",
    "a": "Sim. Plataformas como Synthesia e HeyGen criam apresentadores digitais realistas."
  },
  {
    "q": "Como funciona uma IA que cria vídeos a partir de texto?",
    "a": "Ela interpreta o prompt, identifica estilos visuais compatíveis e gera cenas baseadas em modelos de difusão ou vídeo-to-video."
  },
  {
    "q": "Qual IA gratuita é melhor para criar vídeos rapidamente?",
    "a": "CapCut e InVideo são opções populares por oferecer recursos robustos sem custo inicial."
  },
  {
    "q": "Qual IA é boa para fazer vídeos de marketing?",
    "a": "Runway e Synthesia são amplamente usadas por empresas para criar vídeos institucionais e promocionais."
  },
  {
    "q": "Dá para fazer vídeos realistas com IA?",
    "a": "Sim. Ferramentas como Luma Dream Machine e Pika Labs criam movimentos realistas e cenas cinematográficas."
  },
  {
    "q": "Qual IA é mais usada para editar vídeos automaticamente?",
    "a": "Descript e Veed.io são referência em edição automatizada baseada em texto."
  },
  {
    "q": "IA para legendar vídeos pode traduzir automaticamente?",
    "a": "Sim. A maioria suporta tradução instantânea para dezenas de idiomas."
  },
  {
    "q": "Existe IA para transformar um vídeo simples em algo mais profissional?",
    "a": "Sim. Runway e Kapwing aplicam filtros, correções de cor, cortes e ajustes automáticos."
  },
  {
    "q": "IA para fazer vídeos usa modelos prontos?",
    "a": "Sim. A maioria oferece templates para acelerar criação de conteúdo."
  },
  {
    "q": "É possível criar vídeos com avatar digital usando IA?",
    "a": "Sim. HeyGen e Synthesia permitem criar apresentadores virtuais realistas."
  },
  {
    "q": "IA para criar vídeos precisa de computador potente?",
    "a": "Não. Como o processamento ocorre na nuvem, até celulares dão conta do uso."
  },
  {
    "q": "Quais ferramentas de IA são boas para transformar áudio em vídeo?",
    "a": "Pika, Runway, Veed.io e Luma AI convertem narrações em vídeos automáticos."
  },
  {
    "q": "Como a IA ajuda iniciantes na edição de vídeo?",
    "a": "Ela automatiza cortes, ritmo, legenda, trilha e transições."
  },
  {
    "q": "IA para editar vídeos pode remover objetos da cena?",
    "a": "Sim. Runway e CapCut possuem recursos de object removal via IA."
  },
  {
    "q": "IA para criar vídeos é boa para criadores de conteúdo?",
    "a": "Sim. Ela acelera produção, reduz custos e permite criar vídeos diariamente."
  },
  {
    "q": "IA para vídeos pode gerar animações completas?",
    "a": "Sim. Várias ferramentas geram animações 2D e 3D baseadas apenas em prompts."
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
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Perguntas Frequentes sobre IA para Criar Vídeos</h2>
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
