import { ChevronDownIcon } from "@heroicons/react/24/solid";

const faqs = [
  {
    "q": "O que é IA para planilhas?",
    "a": "IA para planilhas são ferramentas que usam inteligência artificial para criar, editar e analisar planilhas automaticamente."
  },
  {
    "q": "Para que serve uma IA que faz planilha?",
    "a": "Ela serve para gerar planilhas prontas a partir de comandos em texto, economizando tempo e reduzindo erros."
  },
  {
    "q": "É possível criar planilha com IA sem saber Excel?",
    "a": "Sim. Basta descrever o que você precisa e a IA cria a estrutura da planilha."
  },
  {
    "q": "IA para criar planilhas funciona no Excel e Google Sheets?",
    "a": "Sim. Muitas ferramentas são compatíveis com Excel e Google Sheets."
  },
  {
    "q": "Existe IA para criar planilhas grátis?",
    "a": "Sim. Algumas IAs oferecem planos gratuitos ou testes limitados."
  },
  {
    "q": "Criar planilha com IA é seguro?",
    "a": "Sim, desde que não sejam inseridos dados sensíveis em ferramentas não confiáveis."
  },
  {
    "q": "IA para planilhas ajuda em análise de dados?",
    "a": "Sim. Ela pode criar fórmulas, gráficos e análises automaticamente."
  },
  {
    "q": "IA que faz planilha cria fórmulas automaticamente?",
    "a": "Sim. A IA gera fórmulas com base no objetivo informado."
  },
  {
    "q": "IA para criar planilhas substitui analistas?",
    "a": "Não. Ela acelera tarefas, mas não substitui a análise humana."
  },
  {
    "q": "IA para planilhas é indicada para empresas?",
    "a": "Sim. É muito usada em finanças, vendas, marketing e operações."
  },
  {
    "q": "Criar planilha com IA reduz erros manuais?",
    "a": "Sim. Automatizar fórmulas e estruturas reduz falhas comuns."
  },
  {
    "q": "IA para planilhas pode criar dashboards?",
    "a": "Sim. Algumas ferramentas geram gráficos e dashboards automaticamente."
  },
  {
    "q": "IA que faz planilha funciona em português?",
    "a": "Sim. Muitas ferramentas já entendem comandos em português."
  },
  {
    "q": "IA para criar planilhas é útil para estudantes?",
    "a": "Sim. Ajuda em trabalhos acadêmicos, controle financeiro e organização."
  },
  {
    "q": "Vale a pena usar IA para criar planilhas?",
    "a": "Sim. Ela aumenta produtividade e facilita o uso de planilhas."
  },
  {
    "q": "Qual a melhor IA para criar planilhas?",
    "a": "Depende do objetivo, mas ferramentas modernas já oferecem criação automática."
  },
  {
    "q": "IA consegue criar planilha financeira automaticamente?",
    "a": "Sim. Basta informar o tipo de controle desejado."
  },
  {
    "q": "Dá para criar planilha no Google Sheets com IA?",
    "a": "Sim. Muitas IAs integram diretamente com o Sheets."
  },
  {
    "q": "IA para planilhas cria fórmulas complexas?",
    "a": "Sim. Ela pode criar fórmulas avançadas e condicionais."
  },
  {
    "q": "Criar planilha com IA é realmente gratuito?",
    "a": "Algumas ferramentas oferecem uso gratuito com limitações."
  },
  {
    "q": "IA para criar planilhas funciona offline?",
    "a": "Não. Normalmente requer conexão com a internet."
  },
  {
    "q": "IA que faz planilha entende dados em texto?",
    "a": "Sim. Ela converte texto em colunas e fórmulas."
  },
  {
    "q": "IA pode corrigir erros em planilhas existentes?",
    "a": "Sim. Ela analisa e sugere correções."
  },
  {
    "q": "IA para planilhas ajuda em controle de gastos?",
    "a": "Sim. É um dos usos mais comuns."
  },
  {
    "q": "Criar planilha com IA economiza quanto tempo?",
    "a": "Em muitos casos, horas de trabalho manual."
  },
  {
    "q": "IA para planilhas é melhor que templates prontos?",
    "a": "Sim. Ela cria planilhas personalizadas sob demanda."
  },
  {
    "q": "IA consegue explicar fórmulas de planilhas?",
    "a": "Sim. Muitas ferramentas explicam o que cada fórmula faz."
  },
  {
    "q": "IA para criar planilhas funciona para equipes?",
    "a": "Sim. Especialmente quando integrada a ferramentas colaborativas."
  },
  {
    "q": "IA que faz planilha pode gerar gráficos automaticamente?",
    "a": "Sim. Gráficos são criados com base nos dados."
  },
  {
    "q": "IA para planilhas vale a pena para pequenas empresas?",
    "a": "Sim. Ajuda a organizar dados sem necessidade de especialistas."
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
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Perguntas Frequentes sobre IA para Planilhas</h2>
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
