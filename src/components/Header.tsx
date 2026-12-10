import { CONFIG } from "../config";
import { BuyButton } from "./ui";
export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-gold/20 bg-navy/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <span className="font-display text-lg font-extrabold tracking-wide text-gold">{CONFIG.product}</span>
        <div className="hidden sm:block [&_.btn]:px-4 [&_.btn]:py-2 [&_.btn]:text-sm"><BuyButton label="COMPRAR" /></div>
      </div>
    </header>
  );
}
