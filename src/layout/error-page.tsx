import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePortfolio } from "@/data/i18n";

/** Página para cualquier ruta que no existe (#/lo-que-sea). */
export default function ErrorPage() {
  const { t } = usePortfolio();

  return (
    <main className="min-h-[100dvh] w-full bg-base text-ink-2 font-sans flex flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="text-brand text-xs font-mono uppercase tracking-[0.2em]">404</span>
      <h1 className="text-2xl md:text-3xl text-ink font-semibold tracking-tight">{t.notFoundTitle}</h1>
      <p className="text-sm text-ink-2 max-w-sm">{t.notFoundText}</p>
      <Link
        to="/"
        className="mt-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand border border-brand/40 hover:bg-brand/10 rounded-md px-4 py-2.5 transition-colors"
      >
        <ArrowLeft size={14} aria-hidden /> {t.backHome}
      </Link>
    </main>
  );
}
