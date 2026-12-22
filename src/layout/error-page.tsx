import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePortfolio } from "@/data/i18n";

/** Página para cualquier ruta que no existe (#/lo-que-sea). */
export default function ErrorPage() {
  const { t } = usePortfolio();

  return (
    <main className="min-h-[100dvh] w-full bg-base text-ink-2 font-sans flex flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="badge badge-brand">404</span>
      <h1 className="text-3xl md:text-4xl text-ink font-bold tracking-tight mt-1">{t.notFoundTitle}</h1>
      <p className="text-sm text-ink-2 max-w-sm">{t.notFoundText}</p>
      <Link
        to="/"
        className="btn btn-primary mt-5"
      >
        <ArrowLeft size={15} aria-hidden /> {t.backHome}
      </Link>
    </main>
  );
}
