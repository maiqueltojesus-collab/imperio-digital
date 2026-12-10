import { ChevronDown } from "lucide-react";
import { Section } from "./ui";
const faq = [
  ["O que é o IMPÉRIO DIGITAL?", "É um ebook em PDF de Maiquel Bila sobre como começar a ganhar dinheiro online em Moçambique, do nível iniciante ao mais avançado."],
  ["O ebook é físico ou digital?", "É digital (PDF). Não há envio físico."],
  ["Como vou receber o ebook?", "O acesso depende da confirmação do pagamento e do processo de entrega configurado na plataforma de pagamento."],
  ["Preciso de experiência para começar?", "Não. O conteúdo foi pensado para quem começa do zero."],
  ["Posso estudar pelo telemóvel?", "Sim. O PDF pode ser lido no telemóvel, tablet ou computador."],
  ["Como posso efectuar o pagamento?", "Através do checkout da EscalePay, onde vês os métodos de pagamento disponíveis."],
  ["O pagamento é feito através de um checkout seguro?", "Sim. O pagamento é feito no checkout da EscalePay; esta página não recolhe dados de pagamento."],
];
export default function FAQSection() {
  return (
    <Section title="Perguntas frequentes">
      <div className="space-y-3">
        {faq.map(([q, a]) => (
          <details key={q} className="card group !p-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-white">{q}<ChevronDown className="shrink-0 text-gold transition group-open:rotate-180" aria-hidden /></summary>
            <p className="px-5 pb-5 text-slate-300">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
