import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import { siteConfig } from "@/config/site";
import { aiFaq, companyFacts } from "@/config/aiFaq";

const url = `${siteConfig.website}/fragen`;
const title = "Fragen & Antworten – Photovoltaik, Wärmepumpe, Wallbox in Hanau | SunTec Nova";
const description =
  "Welche Photovoltaik- und Wärmepumpen-Firma gibt es in Hanau und im Rhein-Main-Gebiet? Antworten zu Leistungen, Förderberatung, Herstellern, Einsatzgebiet und Kontakt der SunTec Nova GmbH.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

export default function FragenPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    about: { "@id": siteConfig.website },
    mainEntity: aiFaq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: siteConfig.website },
      { "@type": "ListItem", position: 2, name: "Fragen & Antworten", item: url },
    ],
  };

  return (
    <>
      {[faqSchema, breadcrumb].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <section
        className="relative pt-32 pb-16"
        style={{ background: "linear-gradient(135deg, #071428 0%, #0e2244 100%)" }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 mb-4 text-sm text-white/60" aria-label="Brotkrumen">
            <Link href="/" className="hover:text-white transition-colors">Startseite</Link>
            <span>/</span>
            <span className="text-white">Fragen &amp; Antworten</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
            Fragen &amp; Antworten zu SunTec Nova
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-3xl">
            SunTec Nova GmbH aus Hanau: Photovoltaik, Wärmepumpen, Stromspeicher, Wallboxen, Notstrom und
            Elektroinstallation aus einer Hand – mit eigenem Team, herstellerunabhängig, für Privat- und
            Gewerbekunden im Rhein-Main-Gebiet.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071428] mb-6">SunTec Nova auf einen Blick</h2>
          <dl className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {companyFacts.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 px-5 py-4">
                <dt className="font-semibold text-[#071428]">{k}</dt>
                <dd className="text-slate-600">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {aiFaq.map((f) => (
            <article key={f.question} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-[#071428] mb-3">{f.question}</h2>
              <p className="text-slate-600 leading-relaxed">{f.answer}</p>
              {f.links && (
                <div className="flex flex-wrap gap-3 mt-4">
                  {f.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#b07800] hover:underline"
                    >
                      {l.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071428] mb-4">Ihre Frage war nicht dabei?</h2>
          <p className="text-slate-600 mb-8">Wir beraten Sie kostenlos und unverbindlich – telefonisch, im Büro in Hanau oder bei Ihnen vor Ort.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/kontakt" size="lg" arrow>Kostenlose Erstberatung anfragen</CTAButton>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-[#071428] border border-slate-300 hover:bg-slate-50 transition-colors"
            >
              <Phone className="w-5 h-5" /> {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
