import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/sections/ContactForm";
import CustomerReviews from "@/components/sections/CustomerReviews";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.seo.referenzen.title,
  description: siteConfig.seo.referenzen.description,
  keywords: siteConfig.seo.referenzen.keywords,
  alternates: { canonical: `${siteConfig.website}/referenzen` },
  openGraph: {
    title: siteConfig.seo.referenzen.title,
    description: siteConfig.seo.referenzen.description,
    url: `${siteConfig.website}/referenzen`,
  },
};

// Echte Projektfotos von SunTec Nova. Ohne Kundennamen, Hausnummern oder Kennzeichen.
const P = "/images/projekte/";
const groups = [
  {
    title: "Photovoltaikanlagen",
    items: [
      ["photovoltaikanlage-einfamilienhaus-satteldach-full-black-suntec-nova-hanau.jpg", "Photovoltaikanlage mit Full-Black-Modulen auf einem Einfamilienhaus mit Satteldach"],
      ["photovoltaik-full-black-ziegeldach-wohnhaus-suntec-nova-hanau.jpg", "Full-Black-Module auf einem Ziegeldach"],
      ["photovoltaikanlage-satteldach-dachfenster-draufsicht-suntec-nova-hanau.jpg", "PV-Anlage um zwei Dachfenster herum geplant – Drohnenaufnahme"],
      ["pv-anlage-dach-mit-zwei-gauben-draufsicht-suntec-nova-hanau.jpg", "PV-Anlage auf einem Dach mit zwei Gauben"],
      ["photovoltaikanlage-ziegeldach-um-dachfenster-suntec-nova-hanau.jpg", "Modulbelegung um Dachfenster auf einem Ziegeldach"],
      ["pv-anlage-neben-solarthermie-ziegeldach-draufsicht-suntec-nova-hanau.jpg", "PV-Anlage neben vorhandener Solarthermie"],
      ["photovoltaik-reihenhaus-dach-und-terrassendach-suntec-nova-hanau.jpg", "Photovoltaik auf Reihenhaus- und Terrassendach"],
      ["pv-anlage-flachdach-aufstaenderung-suntec-nova-hanau.jpg", "PV-Anlage mit Aufständerung auf einem Flachdach"],
    ],
  },
  {
    title: "Wärmepumpen",
    items: [
      ["waermepumpe-bosch-und-pv-anlage-einfamilienhaus-suntec-nova-hanau.jpg", "Bosch-Wärmepumpe und Photovoltaikanlage an einem Einfamilienhaus"],
      ["waermepumpe-bosch-luft-wasser-aussengeraet-suntec-nova-hanau.jpg", "Außengerät einer Bosch-Luft-Wasser-Wärmepumpe"],
      ["bosch-waermepumpe-aussengeraet-montage-suntec-nova-hanau.jpg", "Montage eines Bosch-Wärmepumpen-Außengeräts"],
    ],
  },
  {
    title: "Elektro, Speicher und Wallbox",
    items: [
      ["zaehlerschrank-neu-aufgebaut-elektroinstallation-hanau-suntec-nova.jpg", "Neu aufgebauter Zählerschrank"],
      ["zaehlerschrank-wechselrichter-stromspeicher-keller-installation-suntec-nova.jpg", "Wechselrichter und Zählerschrank im Keller"],
      ["wallbox-fronius-standsaeule-installation-hanau-suntec-nova.jpg", "Fronius-Wallbox auf Standsäule"],
    ],
  },
  {
    title: "Unser Team bei der Arbeit",
    items: [
      ["monteure-photovoltaik-montage-dach-geruest-suntec-nova-hanau.jpg", "Unsere Monteure bei der PV-Montage auf dem Dach"],
      ["photovoltaik-montage-an-dachgaube-detail-suntec-nova-hanau.jpg", "Montagedetail: PV-Module an einer Dachgaube"],
    ],
  },
];

const gallerySchema = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Projekte von SunTec Nova – Photovoltaik, Wärmepumpen, Elektro",
  url: `${siteConfig.website}/referenzen`,
  author: { "@id": siteConfig.website },
  image: groups.flatMap((g) =>
    g.items.map(([file, alt]) => ({
      "@type": "ImageObject",
      contentUrl: `${siteConfig.website}${P}${file}`,
      caption: `${alt} – SunTec Nova`,
      creator: { "@id": siteConfig.website },
    })),
  ),
};

export default function ReferenzenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }} />
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #071428 0%, #0e2244 60%, #172e5e 100%)" }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4 text-sm text-white/60">
              <Link href="/" className="hover:text-white transition-colors">Startseite</Link>
              <span>/</span>
              <span className="text-white">Projekte</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Unsere Projekte –{" "}
              <span style={{ color: "#f5a800" }}>echte Fotos aus der Region.</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              Zahlreiche erfolgreich abgeschlossene Projekte im Rhein-Main-Gebiet:
              Photovoltaik, Wärmepumpen, Stromspeicher, Wallboxen und
              Zählerschränke – geplant und installiert von unserem eigenen Team.
            </p>
          </div>
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.title} className={`py-16 ${gi % 2 ? "bg-white" : "bg-[#f8fafc]"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#071428] mb-8">{g.title}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {g.items.map(([file, alt]) => (
                <figure key={file} className="rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={P + file} alt={`${alt} – SunTec Nova`} loading="lazy" className="w-full h-64 object-cover" />
                  <figcaption className="px-4 py-3 text-sm text-slate-600">{alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm">
            Zum Schutz unserer Kunden zeigen wir keine Namen, Adressen, Hausnummern oder Kennzeichen.
          </p>
        </div>
      </section>

      <CustomerReviews compact />

      <section className="py-20" style={{ background: "linear-gradient(135deg, #f5a800, #d4900a)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ihr Projekt könnte das nächste sein.
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Kostenlose Erstberatung – für Privat- und Gewerbekunden im Rhein-Main-Gebiet.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <CTAButton href="/kontakt" variant="secondary" size="lg" arrow>
              Jetzt Beratung anfragen
            </CTAButton>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white border-2 border-white/40 hover:border-white transition-colors"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Kontakt"
            title="Anfrage stellen"
            subtitle="Teilen Sie uns Ihr Vorhaben mit – wir melden uns schnell."
          />
          <ContactForm />
        </div>
      </section>

      <div className="h-16 lg:hidden" />
    </>
  );
}
