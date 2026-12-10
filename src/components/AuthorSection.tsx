import { CONFIG } from "../config";
import { ImageSlot, Section } from "./ui";
export default function AuthorSection() {
  return (
    <Section title="MAIQUEL BILA">
      <div className="grid items-center gap-8 md:grid-cols-[260px_1fr]">
        <ImageSlot src={CONFIG.images.author} alt={`Fotografia de ${CONFIG.author}`} hint="Coloca a fotografia real em public/author.jpg" className="aspect-square w-full max-w-[260px] rounded-2xl border border-gold/40 object-cover" />
        <p className="max-w-xl text-lg leading-relaxed text-slate-300">Este projecto nasceu com o propósito de ajudar pessoas a compreender melhor as oportunidades do mundo digital e a desenvolver competências para construir os seus próprios negócios online.</p>
      </div>
    </Section>
  );
}
