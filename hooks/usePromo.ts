import { useEffect, useState } from "react";
import { CONFIG } from "../config";
import { getPromo } from "../lib/promo";
export function usePromo() {
  const [promo] = useState(getPromo);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const t = setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", tick); };
  }, []);
  const left = promo ? Math.max(0, promo.end - now) : 0; // diferença entre hora actual e fim guardado
  const active = left > 0, sec = Math.floor(left / 1000);
  return {
    started: !!promo, active,
    h: Math.floor(sec / 3600), m: Math.floor((sec % 3600) / 60), s: sec % 60,
    price: active ? CONFIG.promoPrice : CONFIG.normalPrice,
    url: active ? CONFIG.promoCheckoutUrl : CONFIG.normalCheckoutUrl,
  };
}
