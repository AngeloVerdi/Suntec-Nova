import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Thermometer,
  Sun,
  CheckCircle,
  ArrowRight,
  Home,
  Leaf,
  TrendingDown,
  Zap,
  Shield,
  Phone,
} from "lucide-react";
import FAQ from "@/components/sections/FAQ";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ContactForm from "@/components/sections/ContactForm";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import FoerderSection from "@/components/sections/FoerderSection";
import { siteConfig } from "@/config/site";
import { heatPumpBrands } from "@/config/brands";

export const metadata: Metadata = {
  title: siteConfig.seo.waermepumpe.title,
  description: siteConfig.seo.waermepumpe.description,
  keywords: siteConfig.seo.waermepumpe.keywords,
  alternates: { canonical: `${siteConfig.website}/waermepumpe` },
  openGraph: {
    title: siteConfig.seo.waermepumpe.title,
    description: siteConfig.seo.waermepumpe.description,
    url: `${siteConfig.website}/waermepumpe`,
  },
};

const waermepumpeSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Wärmepumpe Installation",
  provider: {
    "@type": "LocalBusiness",
    name: siteConfig.companyName,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: "DE",
    },
  },
  areaServed: siteConfig.serviceAreas.map((a) => a.name).join(", "),
  description:
    "Beratung, Planung und Installation von Luft-Wasser-, Wasser-Wasser- und Erdwärmepumpen im Rhein-Main-Gebiet.",
  serviceType: "Wärmepumpe Installation",
};

const faqWaermepumpe = siteConfig.faqItems.filter((f) =>
  f.question.toLowerCase().includes("wärmepumpe") ||
  f.question.toLowerCase().includes("förderung") ||
  f.question.toLowerCase().includes("installation") ||
  f.question.toLowerCase().includes("kombinier")
);

const vorteile = [
  {
    icon: TrendingDown,
    title: "Deutlich niedrigere Heizkosten",
    description:
      "Eine Wärmepumpe erzeugt aus 1 kWh Strom 3–5 kWh Wärme. Das bedeutet: drastisch niedrigere Heizkosten, besonders in Kombination mit Photovoltaik.",
  },
  {
    icon: Leaf,
    title: "Klimaschonend heizen",
    description:
      "Wärmepumpen nutzen die kostenlose Energie aus Luft, Erde oder Grundwasser. Der CO₂-Ausstoß sinkt auf einen Bruchteil fossiler Heizsysteme.",
  },
  {
    icon: Shield,
    title: "Langfristige Wertsteigerung",
    description:
      "Eine moderne Heizung erhöht den Wert Ihrer Immobilie. Energieausweis und Gebäudewert profitieren direkt vom Austausch der alten Heizung.",
  },
  {
    icon: Zap,
    title: "Kombinierbar mit Photovoltaik",
    description:
      "Das ist die perfekte Kombination: Ihre PV-Anlage liefert den günstigen Strom, den die Wärmepumpe nutzt – maximale Unabhängigkeit.",
  },
  {
    icon: Home,
    title: "Auch im Altbau möglich",
    description:
      "Moderne Wärmepumpen sind auch für Bestandsgebäude geeignet. Wir prüfen Ihre Situation und finden die passende Lösung – mit ehrlicher Bewertung.",
  },
  {
    icon: Sun,
    title: "Bis zu 70 % Förderung",
    description:
      "Die Bundesförderung (BEG) unterstützt den Heizungstausch mit erheblichen Zuschüssen. Wir beantragen die Förderung komplett für Sie.",
  },
];

const typesData = [
  {
    title: "Luft-Wasser-Wärmepumpe",
    description:
      "Die häufigste Variante. Einfache Installation ohne Erdarbeiten – geeignet für die meisten Gebäude. Niedrige Installationskosten, gute Jahresarbeitszahl.",
    ideal: "Für die meisten Einfamilienhäuser ideal",
    color: "#f5a800",
  },
  {
    title: "Wasser-Wasser-Wärmepumpe",
    description:
      "Nutzt das Grundwasser als Wärmequelle. Besonders effizient – sehr hohe Jahresarbeitszahlen. Genehmigungspflichtig, aber langfristig sehr wirtschaftlich.",
    ideal: "Für Grundstücke mit geeignetem Grundwasser",
    color: "#1a6fa8",
  },
  {
    title: "Erdwärme-Wärmepumpe",
    description:
      "Nutzt die konstante Temperatur im Erdreich. Höchste Effizienz, unabhängig von Außentemperaturen. Erfordert Erdbohrungen oder Flächenkollektor.",
    ideal: "Für hohe Effizienz und viel Platz",
    color: "#2e7d4f",
  },
];

export default function WaermepumpePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(waermepumpeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqWaermepumpe.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />

      {/* ─── HERO ─────────────────────────────────────────── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #071428 0%, #0e2244 60%, #172e5e 100%)" }}
      >
        <div
          className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #f5a800, transparent)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4 text-sm text-white/60">
              <Link href="/" className="hover:text-white transition-colors">Startseite</Link>
              <span>/</span>
              <span className="text-white">Wärmepumpe</span>
            </div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-bold uppercase tracking-widest"
              style={{ background: "rgba(245,168,0,0.2)", color: "#ffc324" }}
            >
              <Thermometer className="w-3.5 h-3.5" />
              Wärmepumpe Hanau & Rhein-Main
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Wärmepumpe in Hanau und im Rhein-Main-Gebiet –{" "}
              <span style={{ color: "#f5a800" }}>nachhaltig heizen, dauerhaft sparen.</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              Schluss mit teuren Öl- und Gasrechnungen. Eine moderne Wärmepumpe
              heizt Ihr Zuhause mit erneuerbarer Energie – effizient, verlässlich
              und mit bis zu 70 % staatlicher Förderung. SunTec Nova berät und
              installiert in Hanau und dem gesamten Rhein-Main-Gebiet.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <CTAButton href="/kontakt" size="lg" arrow>
                Jetzt Wärmepumpe prüfen lassen
              </CTAButton>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white border-2 border-white/30 hover:border-white/60 transition-all"
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                "Beratung vor Ort",
                "Förderantrag inklusive",
                "Altbau-geeignet",
                "Kombination mit PV möglich",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0" style={{ color: "#f5a800" }} />
                  <span className="text-sm text-white/70">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WARUM WÄRMEPUMPE ─────────────────────────────── */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Warum Wärmepumpe?"
            title="Die bessere Heizung – jetzt und in Zukunft"
            subtitle="Gas- und Ölheizungen werden teurer, regulierter und müssen langfristig ersetzt werden. Eine Wärmepumpe ist die zukunftssichere Alternative – mit echten wirtschaftlichen Vorteilen."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vorteile.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(245,168,0,0.1)" }}
                >
                  <item.icon className="w-6 h-6" style={{ color: "#f5a800" }} />
                </div>
                <h3 className="text-base font-bold text-[#071428] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRAXIS: ÖL → WÄRMEPUMPE ──────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Aus der Praxis"
            title="Von der Ölheizung zur Wärmepumpe"
            subtitle="In diesem Einfamilienhaus haben wir einen alten Ölkessel samt Warmwasserbereiter gegen eine Luft-Wasser-Wärmepumpe von Roth getauscht. Planung, Förderantrag, Montage und Elektroinstallation kamen aus einer Hand."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: "/images/projekte/heizungsraum-vorher-alte-oelheizung-heizungstausch-suntec-nova-hanau.jpg", alt: "Heizungsraum vor dem Umbau mit altem Ölkessel", label: "Vorher" },
              { src: "/images/projekte/heizungsraum-nachher-roth-waermepumpe-speicher-suntec-nova-hanau.jpg", alt: "Heizungsraum nach dem Umbau mit Roth-Wärmepumpe und Speicher", label: "Nachher" },
              { src: "/images/projekte/waermepumpe-roth-luft-wasser-aussengeraet-garten-suntec-nova-hanau.jpg", alt: "Außengerät einer Luft-Wasser-Wärmepumpe an der Hauswand", label: "Außengerät" },
              { src: "/images/projekte/waermepumpe-aussengeraet-einfamilienhaus-hauswand-suntec-nova-hanau.jpg", alt: "Einfamilienhaus mit neuer Wärmepumpe im Garten", label: "Gesamtansicht" },
            ].map((img) => (
              <figure key={img.src} className="relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <div className="relative w-full h-64">
                  <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
                <figcaption className="px-4 py-3 text-sm font-semibold text-[#071428]">{img.label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-bold text-[#071428] mb-3">Wärmepumpe im Altbau – geht das?</h2>
            <p className="text-slate-600 leading-relaxed">
              Ja, in vielen Fällen. Entscheidend sind Heizkörper, Dämmung und die nötige Vorlauftemperatur.
              Bei der kostenlosen Eignungsprüfung vor Ort prüfen wir, ob Ihr Haus in Hanau oder Umgebung ohne
              große Umbauten geeignet ist und welche Förderung Sie erhalten können.{" "}
              <Link href="/waermepumpe-foerderung" className="font-semibold underline" style={{ color: "#1a6fa8" }}>
                Mehr zur Förderung der Wärmepumpe
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ─── FÜR WEN ──────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Für wen lohnt sich eine Wärmepumpe?"
                title="Die Wärmepumpe passt zu Ihnen, wenn …"
                centered={false}
              />
              <div className="space-y-3">
                {[
                  "Sie eine alte Öl- oder Gasheizung haben, die ersetzt werden muss",
                  "Sie Ihr Haus modernisieren oder sanieren möchten",
                  "Sie eine Photovoltaikanlage haben oder planen",
                  "Sie langfristig unabhängig von fossilen Brennstoffen werden möchten",
                  "Sie die staatliche Förderung von bis zu 70 % nutzen möchten",
                  "Sie die Energieeffizienzklasse Ihrer Immobilie verbessern wollen",
                  "Sie im Neubau oder bei einer Kernsanierung planen",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#f8fafc] border border-slate-100">
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#f5a800" }} />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="rounded-2xl p-8 text-white"
              style={{ background: "linear-gradient(135deg, #071428, #0e2244)" }}
            >
              <h3 className="text-xl font-bold mb-2">Kostenlose Eignungsprüfung</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Sie sind sich nicht sicher, ob eine Wärmepumpe zu Ihrem
                Gebäude passt? Wir kommen zu Ihnen – kostenlos und
                unverbindlich – und prüfen vor Ort, welche Lösung für Sie
                wirtschaftlich sinnvoll ist.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  "Analyse Ihres Ist-Zustands",
                  "Wirtschaftlichkeitsberechnung",
                  "Förderübersicht aktuell",
                  "Empfehlung ohne Verkaufsdruck",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 shrink-0" style={{ color: "#f5a800" }} />
                    <span className="text-slate-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <CTAButton href="/kontakt" arrow>
                Kostenlos prüfen lassen
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TYPEN ────────────────────────────────────────── */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Welcher Typ passt zu Ihnen?"
            title="Die drei wichtigsten Wärmepumpentypen"
            subtitle="Je nach Gebäude, Grundstück und Budget gibt es unterschiedliche Lösungen. Wir beraten Sie ehrlich – ohne Sie in eine Richtung zu drängen."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {typesData.map((type, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div
                  className="w-2 h-16 rounded-full mb-4"
                  style={{ background: type.color }}
                />
                <h3 className="text-base font-bold text-[#071428] mb-2">{type.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{type.description}</p>
                <div
                  className="text-xs font-semibold px-3 py-1.5 rounded-full inline-block"
                  style={{ background: `${type.color}18`, color: type.color }}
                >
                  {type.ideal}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HERSTELLER ───────────────────────────────────── */}
      <section className="py-20 bg-[#f8fafc]" aria-labelledby="wp-hersteller">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#d4900a" }}>Herstellerunabhängig</p>
            <h2 id="wp-hersteller" className="text-3xl md:text-4xl font-bold text-[#071428] mb-5">
              Freie Herstellerwahl – Ihre Wünsche stehen im Mittelpunkt
            </h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              Die SunTec Nova GmbH arbeitet herstellerunabhängig. Wir können Wärmepumpen aller auf dem
              deutschen Markt verfügbaren Hersteller anbieten und auf Kundenwunsch mit entsprechenden
              Herstellern und Lieferanten zusammenarbeiten.
            </p>
            <p className="text-slate-700 leading-relaxed mb-3">
              Sie entscheiden, welchen Hersteller Sie bevorzugen. Gerne beraten wir Sie auch bei der Auswahl
              der passenden Wärmepumpe für Ihre Immobilie, Ihren Energiebedarf und Ihr Budget.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Wir begleiten Sie von der Beratung und Planung über die Unterstützung bei Fördermitteln bis zur
              fachgerechten Installation und Inbetriebnahme.
            </p>
          </div>
          <ul className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
            {heatPumpBrands.map((b) => (
              <li
                key={b.name}
                className="h-14 sm:h-20 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center px-2 sm:px-3"
              >
                {b.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.logo} alt={`${b.name} Wärmepumpe`} loading="lazy" className="max-h-8 sm:max-h-12 max-w-full w-auto object-contain" />
                ) : (
                  <span className="text-center text-xs sm:text-base font-semibold text-slate-800 leading-tight">{b.name}</span>
                )}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-600 mt-6">
            Die aufgeführten Marken sind Beispiele und keine Einschränkung unseres Angebots. Es handelt sich nicht
            um offizielle Herstellerpartnerschaften; die Verfügbarkeit richtet sich nach Hersteller und Lieferant.
          </p>
        </div>
      </section>

      {/* ─── KOMBINATION PV + WP ──────────────────────────── */}
      <section className="py-20 bg-[#071428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
                style={{ color: "#f5a800", background: "rgba(245,168,0,0.15)" }}
              >
                Die ideale Kombination
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                Photovoltaik + Wärmepumpe:
                <br />
                <span style={{ color: "#f5a800" }}>Maximale Unabhängigkeit.</span>
              </h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                Wenn Ihre Photovoltaikanlage tagsüber günstigen Eigenstrom
                produziert und die Wärmepumpe diesen Strom direkt nutzt, sinken
                Ihre Betriebskosten dramatisch – auf fast null an sonnigen Tagen.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Heizstrom aus eigener PV-Produktion: fast kostenlos",
                  "Eigenverbrauchsquote auf bis zu 80 % steigern",
                  "Smart-Home-Steuerung beider Systeme möglich",
                  "Förderung für PV und Wärmepumpe kombinierbar",
                  "Wir planen beide Systeme aufeinander abgestimmt",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#f5a800" }} />
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
              <CTAButton href="/photovoltaik" variant="outline" arrow>
                Mehr über Photovoltaik erfahren
              </CTAButton>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Wärme pro kWh Strom", value: "3–5 kWh", sub: "je nach Gebäude und Anlage" },
                { label: "Förderung BEG", value: "bis 70 %", sub: "der förderfähigen Kosten" },
                { label: "Eigenverbrauch mit Speicher", value: "bis 80 %", sub: "Ihres Solarstroms" },
                { label: "CO₂-Einsparung", value: "bis 90 %", sub: "gegenüber Gasheizung" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-5 border border-white/10 bg-white/5 text-center"
                >
                  <div className="text-3xl font-black mb-1" style={{ color: "#f5a800" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-white mb-0.5">{stat.label}</div>
                  <div className="text-xs text-slate-500">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROCESS ──────────────────────────────────────── */}
      <ProcessSteps />

      {/* ─── FÖRDERUNG ────────────────────────────────────── */}
      <FoerderSection />

      {/* ─── FAQ ──────────────────────────────────────────── */}
      <FAQ
        items={faqWaermepumpe.length >= 4 ? faqWaermepumpe : siteConfig.faqItems.slice(0, 6)}
        label="FAQ Wärmepumpe"
        title="Ihre Fragen zur Wärmepumpe"
        subtitle="Alles Wichtige rund um Kosten, Förderung, Technik und Ablauf – transparent erklärt."
      />

      {/* ─── FINAL CTA ────────────────────────────────────── */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #f5a800, #d4900a)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Wärmepumpe in Hanau & Rhein-Main
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Lassen Sie uns prüfen, ob eine Wärmepumpe für Ihr Haus wirtschaftlich
            sinnvoll ist. Kostenlos, persönlich, unverbindlich.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <CTAButton href="/kontakt" variant="secondary" size="lg" arrow>
              Kostenlose Beratung anfragen
            </CTAButton>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white border-2 border-white/40 hover:border-white hover:bg-white/10 transition-all"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ──────────────────────────────────────── */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Anfrage"
            title="Jetzt Wärmepumpe anfragen"
            subtitle="Schildern Sie uns Ihr Vorhaben – wir melden uns schnell."
          />
          <ContactForm />
        </div>
      </section>

      <div className="h-16 lg:hidden" />
    </>
  );
}
