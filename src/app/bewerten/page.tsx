import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PenLine, Heart } from "lucide-react";
import { reviews } from "@/config/reviews";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Bewerten Sie SunTec Nova – Google & Trustpilot" },
  description: "Sie sind Kunde von SunTec Nova? Teilen Sie Ihre Erfahrung auf Google oder Trustpilot.",
  alternates: { canonical: `${siteConfig.website}/bewerten` },
  robots: { index: false, follow: true },
};

const platforms = [
  {
    name: "Google",
    text: "Ihre Bewertung erscheint im Google-Unternehmensprofil und auf Google Maps.",
    href: reviews.google.writeUrl,
    qr: "/images/bewertung/google-qr.png",
    color: "#071428",
  },
  {
    name: "Trustpilot",
    text: "Ihre Bewertung erscheint öffentlich auf unserer Trustpilot-Seite.",
    href: reviews.trustpilot.writeUrl,
    qr: "/images/bewertung/trustpilot-qr.png",
    color: "#00b67a",
  },
];

export default function BewertenPage() {
  return (
    <>
      <section className="relative pt-32 pb-14" style={{ background: "linear-gradient(135deg, #071428 0%, #0e2244 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-10 h-10 mx-auto mb-4" style={{ color: "#f5a800" }} />
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-5">Danke, dass Sie sich für SunTec Nova entschieden haben</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Ihre ehrliche Meinung hilft anderen Hauseigentümern bei der Entscheidung – und uns, noch besser zu werden.
            Die Bewertung dauert nur eine Minute.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          {platforms.map((p) => (
            <div key={p.name} className="rounded-2xl border border-slate-200 p-6 sm:p-8 text-center flex flex-col items-center">
              <h2 className="text-2xl font-bold text-[#071428] mb-2">Auf {p.name} bewerten</h2>
              <p className="text-slate-600 mb-6">{p.text}</p>
              <Image src={p.qr} alt={`QR-Code: SunTec Nova auf ${p.name} bewerten`} width={180} height={180} className="mb-6 hidden sm:block" />
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-white w-full sm:w-auto"
                style={{ background: p.color }}
              >
                <PenLine className="w-5 h-5" /> Jetzt auf {p.name} bewerten
              </a>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto px-4 mt-12 text-sm text-slate-500 space-y-3">
          <p>
            <strong className="text-slate-700">Hinweis:</strong> Bitte bewerten Sie nur, wenn Sie tatsächlich Kunde von SunTec Nova waren,
            und schildern Sie Ihre eigene Erfahrung. Wir bieten für Bewertungen keine Gegenleistung an und veröffentlichen
            auf unserer Website keine Bewertungen ohne Ihre Zustimmung.
          </p>
          <p>
            Mit Klick auf einen Button verlassen Sie unsere Website. Es gelten dann die Datenschutzbestimmungen und
            Nutzungsbedingungen von Google bzw. Trustpilot. Mehr dazu in unserer{" "}
            <Link href="/datenschutz" className="underline">Datenschutzerklärung</Link>.
          </p>
          <p>
            Sie sind nicht zufrieden? Sprechen Sie uns gerne direkt an:{" "}
            <a href={`tel:${siteConfig.phone}`} className="underline">{siteConfig.phoneDisplay}</a> oder{" "}
            <a href={`mailto:${siteConfig.email}`} className="underline">{siteConfig.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
