import { CONFIG } from "../config";
import { usePromo } from "../hooks/usePromo";
const Box = ({ v, l }: { v: number; l: string }) => (
  <div className="text-center">
    <div className="w-20 rounded-xl border border-gold/40 bg-white/5 py-3 font-display text-3xl font-bold tabular-nums text-white">{String(v).padStart(2, "0")}</div>
    <span className="mt-1 block text-[11px] tracking-widest text-slate-400">{l}</span>
  </div>
);
export default function CountdownTimer() {
  const p = usePromo();
  if (!p.started) return null;
  if (!p.active) return <p className="text-slate-300">A tua promoção individual terminou. Preço actual: {CONFIG.normalPrice} MZN.</p>;
  return (
    <div role="timer">
      <p className="mb-3 text-sm text-slate-300">A tua oportunidade especial termina em:</p>
      <div className="flex gap-3"><Box v={p.h} l="HORAS" /><Box v={p.m} l="MINUTOS" /><Box v={p.s} l="SEGUNDOS" /></div>
    </div>
  );
}
