import { ChevronDownIcon } from "@heroicons/react/24/solid";

const faqs = [
  {
    "q": "O que é IA para música?",
    "a": "IA para música é tecnologia que usa inteligência artificial para gerar melodias, letras, arranjos e vozes automaticamente. Ela aprende padrões musicais e cria composições originais com base em prompts textuais, estilos específicos ou referências sonoras fornecidas pelo usuário."
  },
  {
    "q": "Para que serve a inteligência artificial para música?",
    "a": "Inteligência artificial para música serve para criar composições, gerar letras, produzir vocais, montar arranjos, criar trilhas sonoras e acelerar processos de produção musical. Ela auxilia músicos, criadores de conteúdo, produtores e pessoas sem conhecimento técnico."
  },
  {
    "q": "Como funciona a IA para criar música?",
    "a": "IA para criar música funciona analisando grandes bases de dados musicais e usando modelos generativos para produzir melodias, harmonias e letras. O usuário descreve o estilo em um prompt e a ferramenta transforma essa descrição em uma música completa."
  },
  {
    "q": "Como usar IA para fazer música?",
    "a": "Para usar IA para fazer música, basta escrever um prompt com estilo, ritmo e tema. A IA gera letra, melodia, voz e arranjo automaticamente. Plataformas como Suno e Udio permitem criar músicas completas sem conhecimento de produção musical."
  },
  {
    "q": "Quais são as melhores IAs para música?",
    "a": "As melhores IAs para música incluem Suno, Udio, AIVA e Soundraw. Elas geram músicas completas, vocais, trilhas instrumentais e até mixagens automáticas. A escolha depende do tipo de projeto e do uso comercial desejado."
  },
  {
    "q": "IA para criar música é boa?",
    "a": "IA para criar música é eficaz porque gera composições completas com qualidade profissional, incluindo letra, voz, harmonia e mixagem automática. Ela é usada tanto por amadores quanto por músicos profissionais para acelerar processos criativos."
  },
  {
    "q": "IA substitui músicos?",
    "a": "IA não substitui músicos, porque depende de direção artística humana. Ela automatiza tarefas repetitivas e ajuda na criatividade, mas conceitos como interpretação, emoção e escolha estética continuam sendo responsabilidade dos artistas."
  },
  {
    "q": "É possível criar músicas completas com IA?",
    "a": "Sim. É possível criar músicas completas com IA, incluindo letra, melodia, instrumentos, arranjos e vocais sintéticos. Ferramentas modernas geram faixas finalizadas prontas para uso em vídeos, jogos, publicidade e plataformas de streaming."
  },
  {
    "q": "IA para música pode imitar estilos de artistas famosos?",
    "a": "IA para música pode gerar músicas inspiradas em estilos específicos, mas sem copiar vozes ou melodias protegidas por direitos autorais. Ela recria características gerais, como ritmo, harmonia e atmosfera."
  },
  {
    "q": "Posso usar músicas criadas com IA comercialmente?",
    "a": "Sim, mas depende da plataforma usada. Algumas IAs liberam uso comercial total, enquanto outras exigem licenciamento. É essencial verificar os termos de uso antes de publicar ou monetizar músicas geradas por IA."
  },
  {
    "q": "IA para fazer música é gratuita?",
    "a": "IA para fazer música pode ser gratuita em planos básicos, mas normalmente com limites de geração. Ferramentas pagas oferecem mais qualidade, velocidade e direitos comerciais. Suno, Udio e AIVA têm versões free e versões premium."
  },
  {
    "q": "Como a IA cria letras de música?",
    "a": "A IA cria letras de música analisando padrões linguísticos e estruturais de milhares de composições. Ela usa prompts para definir tema, estilo e emoção, gerando letras completas em poucos segundos."
  },
  {
    "q": "IA para música funciona em português?",
    "a": "IA para música funciona em português e consegue gerar letras e vocais em PT-BR. Ferramentas modernas entendem prompts em português e são capazes de cantar com boa pronúncia e prosódia."
  },
  {
    "q": "Como escolher a melhor IA para criar música?",
    "a": "Para escolher a melhor IA para criar música, defina o objetivo: músicas completas (Suno, Udio), trilhas instrumentais (AIVA, Soundraw), vocais (Kits.AI), ou mixagem e edição (iZotope). Também verifique direitos comerciais e limitações do plano."
  },
  {
    "q": "IA para música é segura em relação a direitos autorais?",
    "a": "IA para música é segura quando a plataforma garante que as obras são originais. Porém, cada serviço possui regras próprias de copyright. É importante conferir se a música pode ser usada comercialmente e se há restrições de distribuição."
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
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Perguntas Frequentes sobre IA para Criar Música</h2>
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
