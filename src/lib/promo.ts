import { CONFIG } from "../config";
export type Promo = { id: string; start: number; end: number };
const read = (): Promo | null => {
  try {
    const p = JSON.parse(localStorage.getItem(CONFIG.storageKey) ?? "null");
    return p && typeof p.start === "number" && typeof p.end === "number" ? p : null;
  } catch { return null; }
};
/** Cria o prazo na 1.ª visita e reutiliza-o depois. Se o navegador não conseguir guardar, devolve null (sem promoção, para nunca reiniciar). */
export function getPromo(): Promo | null {
  const saved = read();
  if (saved) return saved;
  const start = Date.now();
  const promo = { id: crypto.randomUUID?.() ?? String(start), start, end: start + CONFIG.campaignHours * 3_600_000 };
  try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(promo)); } catch { return null; }
  return read();
}
