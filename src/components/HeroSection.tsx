import { CONFIG } from "../config";
import { usePromo } from "../hooks/usePromo";
import CountdownTimer from "./CountdownTimer";
import { BuyButton, ImageSlot, Price } from "./ui";
export default function HeroSection() {
  const p = usePromo();
  return (
    <section className="px-5 pb-16 pt-12 md:pt-20">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className="hero-in space-y-6">
          {p.active && <span className="inline-block rounded-full border border-gold/60 bg-gold/10 px-4 py-1 text-xs font-semibold tracking-wider text-goldl">OFERTA ESPECIAL EXCLUSIVA — 24 HORAS</span>}
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-white md:text-5xl">TRANSFORMA O TEU TELEMÓVEL NUMA OPORTUNIDADE DE NEGÓCIO.</h1>
          <p className="text-lg text-slate-300">Descobre como começar a ganhar dinheiro online em Moçambique, mesmo que ainda não tenhas experiência.</p>
          <div className="space-y-5"><Price /><CountdownTimer /><BuyButton label="QUERO O MEU IMPÉRIO DIGITAL" /></div>
        </div>
        <div className="relative mx-auto w-64 md:w-80">
          <div className="absolute inset-0 -z-10 rounded-full bg-gold/25 blur-3xl" />
          <ImageSlot src={CONFIG.images.cover} alt={`Capa do ebook ${CONFIG.product}`} hint="Capa em public/cover.png" className="aspect-[3/4] w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.7)]" />
        </div>
      </div>
    </section>
  );
}
