import CountdownTimer from "./CountdownTimer";
import { usePromo } from "../hooks/usePromo";
import { BuyButton, Price } from "./ui";
export default function OfferSection() {
  const p = usePromo();
  return (
    <section id="oferta" className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-2xl rounded-3xl border border-gold/50 bg-gradient-to-b from-gold/10 to-transparent p-8 text-center shadow-[0_0_80px_rgba(212,175,55,.15)] md:p-12">
        <h2 className="font-display text-3xl font-bold text-white">Oferta especial de lançamento</h2>
        <p className="mt-4 text-slate-300">{p.active ? "Aproveita a tua oferta especial de lançamento. Tens 24 horas a partir da tua primeira visita para adquirir o IMPÉRIO DIGITAL pelo preço promocional." : "O IMPÉRIO DIGITAL está disponível pelo preço normal."}</p>
        <div className="my-8 flex flex-col items-center gap-6"><Price /><CountdownTimer /><BuyButton withPrice /></div>
        {p.active && <p className="text-xs text-slate-500">O prazo é contado neste navegador, a partir da tua primeira visita.</p>}
      </div>
    </section>
  );
}
