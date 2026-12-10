import { ReactNode, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { CONFIG } from "../config";
import { usePromo } from "../hooks/usePromo";

export const Section = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
  <section id={id} className="px-5 py-16 md:py-24"><div className="mx-auto max-w-5xl">
    <h2 className="mb-10 max-w-2xl font-display text-3xl font-bold leading-tight text-white md:text-4xl">{title}</h2>{children}
  </div></section>
);

export function ImageSlot({ src, alt, hint, className = "" }: { src: string; alt: string; hint: string; className?: string }) {
  const [err, setErr] = useState(false);
  return err
    ? <div className={`grid place-items-center rounded-2xl border border-dashed border-gold/50 p-4 text-center text-sm text-slate-400 ${className}`}>{hint}</div>
    : <img src={src} alt={alt} loading="lazy" onError={() => setErr(true)} className={className} />;
}

export function Price() {
  const p = usePromo();
  return (
    <div>
      {p.active && <p className="text-slate-400 line-through">{CONFIG.normalPrice} MZN</p>}
      <p className="font-display text-5xl font-extrabold text-gold">{p.price} MZN</p>
      {p.active && <p className="mt-1 text-sm font-semibold text-emerald-400">Poupas {CONFIG.normalPrice - CONFIG.promoPrice} MZN</p>}
    </div>
  );
}

export function BuyButton({ label, withPrice }: { label?: string; withPrice?: boolean }) {
  const p = usePromo();
  const text = withPrice ? `ADQUIRIR AGORA POR ${p.price} MZN` : label;
  if (!p.url) return <button disabled className="btn cursor-not-allowed opacity-50">Oferta indisponível de momento</button>;
  return <a href={p.url} className="btn"><ShoppingBag size={20} aria-hidden />{text}</a>;
}
