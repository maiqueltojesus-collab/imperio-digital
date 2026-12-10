import { useState } from "react";
import { CONFIG } from "../config";
const DOCS = {
  terms: ["Termos e Condições", ["O IMPÉRIO DIGITAL é um produto digital (ebook em PDF) para uso pessoal.", "O acesso depende da confirmação do pagamento na plataforma de pagamento.", "O conteúdo é informativo e não garante resultados financeiros.", "RASCUNHO: revê e completa este texto antes de publicar."]],
  privacy: ["Política de Privacidade", ["Esta página guarda no teu navegador a data de início e fim da promoção, para manter o contador.", "Os pagamentos são tratados pela EscalePay; esta página não recolhe dados de pagamento.", "RASCUNHO: revê e completa este texto antes de publicar."]],
} as const;
export default function Footer() {
  const [open, setOpen] = useState<keyof typeof DOCS | null>(null);
  return (
    <footer className="border-t border-gold/20 px-5 py-10 text-center text-sm text-slate-400">
      <p className="font-display font-bold text-gold">{CONFIG.product} © {CONFIG.year}</p>
      <p>Autor: {CONFIG.author}</p>
      <div className="mt-3 flex justify-center gap-6">
        <button className="underline hover:text-white" onClick={() => setOpen("terms")}>Termos e Condições</button>
        <button className="underline hover:text-white" onClick={() => setOpen("privacy")}>Política de Privacidade</button>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-5" onClick={() => setOpen(null)}>
          <div className="card max-h-[80vh] max-w-lg overflow-auto bg-deep text-left" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-3 font-display text-xl font-bold text-white">{DOCS[open][0]}</h3>
            {DOCS[open][1].map((t) => <p key={t} className="mb-2">{t}</p>)}
            <button className="btn mt-4 !px-5 !py-2" onClick={() => setOpen(null)}>Fechar</button>
          </div>
        </div>
      )}
    </footer>
  );
}
