import { BookOpen, ClipboardCheck, FileText, FolderPlus, ListChecks, PenLine } from "lucide-react";
import { Section } from "./ui";
const items = [
  [BookOpen, "Ebook completo em PDF"], [PenLine, "Exercícios práticos"], [FileText, "Modelos prontos para utilização"],
  [ClipboardCheck, "Plano de acção de 30 dias"], [FolderPlus, "Materiais extra"], [ListChecks, "Checklist e indicadores para acompanhar o progresso"],
] as const;
export default function EbookContents() {
  return (
    <Section title="TUDO O QUE PRECISAS PARA COMEÇAR.">
      <div className="grid gap-5 md:grid-cols-2">
        {items.map(([Icon, t], i) => (
          <div key={t} className="card flex items-center gap-5 !p-7">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold"><Icon size={28} aria-hidden /></span>
            <p className="font-display text-lg font-semibold text-white">{i + 1}. {t}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
