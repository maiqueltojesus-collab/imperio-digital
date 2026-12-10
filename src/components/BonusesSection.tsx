import { CalendarCheck, Dumbbell, LayoutTemplate, Package } from "lucide-react";
import { Section } from "./ui";
const items = [
  [Dumbbell, "Exercícios", "Para colocar o conhecimento em prática."],
  [LayoutTemplate, "Modelos prontos", "Para facilitar a execução."],
  [CalendarCheck, "Plano de 30 dias", "Para organizar os primeiros passos."],
  [Package, "Materiais extra", "Para apoiar a aprendizagem."],
] as const;
export default function BonusesSection() {
  return (
    <Section title="Materiais que te ajudam a avançar">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([Icon, t, d]) => <div key={t} className="card"><Icon className="mb-3 text-gold" size={28} aria-hidden /><h3 className="font-display font-semibold text-white">{t}</h3><p className="mt-1 text-sm text-slate-400">{d}</p></div>)}
      </div>
    </Section>
  );
}
