import Link from "next/link";
import { Star, ExternalLink, PenLine } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TrustpilotWidget from "@/components/sections/TrustpilotWidget";
import { reviews } from "@/config/reviews";

// „Das sagen unsere Kunden“ – ohne externe Skripte und Cookies:
// Bewertungen werden nur verlinkt, Daten fließen erst beim Klick zu Google/Trustpilot.
export default function CustomerReviews({ compact = false }: { compact?: boolean }) {
  const g = reviews.google;
  return (
    <section className={compact ? "py-12 bg-white" : "py-20 bg-white"} id="bewertungen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Kundenbewertungen"
          title="Das sagen unsere Kunden"
          subtitle="Echte Bewertungen unserer Kundinnen und Kunden – direkt auf Google und Trustpilot nachlesbar."
        />

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Google */}
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 sm:p-8 flex flex-col">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Google-Bewertungen</p>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl font-bold text-[#071428]">{g.rating.toFixed(1).replace(".", ",")}</span>
              <div className="flex" aria-label={`${g.rating} von 5 Sternen`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current" style={{ color: "#f5a800" }} />
                ))}
              </div>
            </div>
            <p className="text-slate-600 mb-1">
              {g.count} Bewertungen auf Google
            </p>
            <p className="text-xs text-slate-500 mb-6">Stand: {g.asOf}. Aktuelle Bewertungen sehen Sie direkt bei Google.</p>
            <div className="mt-auto flex flex-col sm:flex-row gap-3">
              <a
                href={g.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-[#071428] hover:bg-[#0e2244] transition-colors"
              >
                Bewertungen lesen <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={g.writeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-[#071428] border border-slate-300 hover:bg-white transition-colors"
              >
                <PenLine className="w-4 h-4" /> Auf Google bewerten
              </a>
            </div>
          </div>

          {/* Trustpilot */}
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 sm:p-8 flex flex-col">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Trustpilot</p>
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-7 h-7 fill-current" style={{ color: "#00b67a" }} />
              <span className="text-2xl font-bold text-[#071428]">Trustpilot</span>
            </div>
            <p className="text-slate-600 mb-6">
              Sie waren mit uns zufrieden – oder haben Verbesserungsvorschläge? Teilen Sie Ihre Erfahrung
              mit anderen Hauseigentümern auf Trustpilot.
            </p>
            <div className="mb-4">
              <TrustpilotWidget />
            </div>
            <div className="mt-auto flex flex-col sm:flex-row gap-3">
              <a
                href={reviews.trustpilot.writeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white hover:opacity-90 transition-opacity"
                style={{ background: "#00b67a" }}
              >
                <PenLine className="w-4 h-4" /> Bewerten Sie uns auf Trustpilot
              </a>
              {reviews.trustpilot.profileLive && (
              <a
                href={reviews.trustpilot.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-[#071428] border border-slate-300 hover:bg-white transition-colors"
              >
                Profil ansehen <ExternalLink className="w-4 h-4" />
              </a>
              )}
            </div>
          </div>
        </div>

        {reviews.quotes.length > 0 && (
          <div className="grid gap-6 md:grid-cols-3 mt-10">
            {reviews.quotes.map((q) => (
              <figure key={q.name + q.date} className="rounded-2xl border border-slate-200 p-6">
                <div className="flex mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#f5a800" }} />
                  ))}
                </div>
                <blockquote className="text-slate-700 leading-relaxed mb-4">&bdquo;{q.text}&ldquo;</blockquote>
                <figcaption className="text-sm text-slate-500">
                  {q.name} · {q.source} · {q.date}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <p className="text-center text-sm text-slate-500 mt-8 max-w-2xl mx-auto">
          Wir zeigen ausschließlich echte Bewertungen und kaufen oder belohnen keine Bewertungen. Die Links führen zu
          Google bzw. Trustpilot; erst beim Klick werden Daten an diese Anbieter übertragen.{" "}
          <Link href="/bewerten" className="underline hover:text-slate-700">Sie sind Kunde? Hier bewerten.</Link>
        </p>
      </div>
    </section>
  );
}
