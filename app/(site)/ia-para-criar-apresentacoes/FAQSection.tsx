import { ChevronDownIcon } from "@heroicons/react/24/solid";

const faqs = [
  {
    "q": "O que é uma IA para fazer slides?",
    "a": "Uma IA para fazer slides é uma ferramenta capaz de gerar automaticamente apresentações completas, criando textos, layouts e imagens a partir de um tema ou prompt digitado pelo usuário, simplificando totalmente o processo de produção de slides."
  },
  {
    "q": "Qual é a melhor IA para criar apresentações?",
    "a": "As melhores IAs para criar apresentações atualmente são Gamma, Beautiful.ai, Canva com IA, Pitch, PowerPoint Copilot, Google Slides com Gemini e Zoho Show AI, variando conforme o objetivo do usuário, como velocidade, personalização, design ou uso corporativo."
  },
  {
    "q": "Existem IAs para criar apresentações de slides grátis?",
    "a": "Sim. Existem opções gratuitas como Canva, Gamma, Google Slides com Gemini, Beautiful.ai (período de teste) e alguns recursos gratuitos do PowerPoint Copilot, todas com funcionalidades suficientes para criar apresentações completas sem custo."
  },
  {
    "q": "Como funciona uma ferramenta de IA para criar apresentações?",
    "a": "A ferramenta recebe um tema, texto ou documento e, com base nisso, gera automaticamente a estrutura dos tópicos, os textos principais, o design visual, o layout dos slides, imagens complementares e até infográficos, permitindo edição manual caso o usuário deseje ajustar."
  },
  {
    "q": "Qual é a IA mais rápida para fazer slides automaticamente?",
    "a": "As IAs mais rápidas para gerar apresentações completas em poucos segundos são Gamma e Canva, que criam slides com textos, imagens, design e estrutura praticamente prontos para uso."
  },
  {
    "q": "Existe IA que cria apresentação a partir de texto, artigo ou PDF?",
    "a": "Sim. Ferramentas como Gamma, Canva, PowerPoint Copilot, Beautiful.ai e Google Gemini conseguem transformar textos longos, PDFs, artigos, documentos e resumos em apresentações prontas automaticamente."
  },
  {
    "q": "Posso usar IA para criar apresentações profissionais?",
    "a": "Sim. A maioria dessas ferramentas gera apresentações com qualidade profissional, sendo usadas para reuniões empresariais, propostas comerciais, pitches, aulas, treinamentos, trabalhos acadêmicos e eventos corporativos. Entre as mais indicadas para uso profissional estão Pitch, Beautiful.ai e Canva."
  },
  {
    "q": "Qual IA cria apresentações com melhor design?",
    "a": "As IAs que se destacam no design são Beautiful.ai, Gamma e Pitch, que oferecem modelos modernos, animações elegantes e ajustes automáticos que deixam os slides visualmente equilibrados e profissionais."
  },
  {
    "q": "IA para criar apresentação é melhor que usar PowerPoint manualmente?",
    "a": "Para quem prioriza rapidez, sim. A IA cria automaticamente a estrutura, organiza os textos, ajusta o design e gera imagens, economizando horas de trabalho. Depois, o usuário ainda pode exportar e finalizar tudo no PowerPoint, se desejar."
  },
  {
    "q": "Tem IA que cria slides com imagens e gráficos automaticamente?",
    "a": "Sim. Plataformas como Gamma, Canva e Beautiful.ai geram gráficos, tabelas, ilustrações e imagens automaticamente com base no conteúdo inserido pelo usuário."
  },
  {
    "q": "Posso baixar a apresentação criada pela IA em PowerPoint (PPT)?",
    "a": "Sim. A maioria das ferramentas permite exportar os slides em formatos como PPTX, PDF ou imagens, especialmente Canva, Gamma e Beautiful.ai."
  },
  {
    "q": "IA para criar apresentações funciona para estudar e fazer trabalhos?",
    "a": "Sim. Estudantes usam essas ferramentas para criar resumos, apresentações de livros, seminários, TCCs e trabalhos escolares com rapidez. As opções mais populares para estudos são Canva, Google Slides e Gamma."
  },
  {
    "q": "IA para criar slides é segura?",
    "a": "Sim, desde que você utilize plataformas confiáveis. Ferramentas como Canva, Microsoft Copilot, Google Gemini, Gamma e Beautiful.ai seguem padrões de segurança e privacidade que protegem os dados enviados pelos usuários."
  },
  {
    "q": "Qual IA cria apresentação no estilo PowerPoint tradicional?",
    "a": "As melhores opções para quem prefere o estilo tradicional do PowerPoint são PowerPoint Copilot, Canva (com exportação para PPT) e Google Slides, que mantêm layouts mais clássicos e fáceis de editar."
  },
  {
    "q": "Qual IA é melhor para apresentações em português?",
    "a": "As ferramentas que melhor compreendem e geram conteúdo em português são Gamma, Canva, Microsoft Copilot e Google Gemini, garantindo textos mais naturais e bem estruturados no idioma."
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
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Perguntas Frequentes sobre IA para Criar Apresentações</h2>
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
