import { Compass, Globe, Layers, Megaphone, Rocket, Smartphone, Wrench } from "lucide-react";
import { Section } from "./ui";
const items = [
  [Globe, "Como funcionam os negócios online"], [Compass, "Como identificar oportunidades digitais"],
  [Rocket, "Como começar mesmo sem experiência"], [Smartphone, "Como criar e vender produtos digitais"],
  [Wrench, "Como utilizar ferramentas digitais"], [Megaphone, "Como desenvolver estratégias de divulgação e vendas"],
  [Layers, "Como organizar uma actividade digital"],
] as const;
export default function BenefitsSection() {
  return (
    <Section title="O que vais aprender">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([Icon, t]) => <div key={t} className="card"><Icon className="mb-3 text-gold" size={28} aria-hidden /><p className="font-semibold text-white">{t}</p></div>)}
      </div>
      <p className="mt-6 text-sm text-slate-400">Os resultados dependem do esforço e da aplicação de cada pessoa. Não garantimos rendimentos.</p>
    </Section>
  );
}
