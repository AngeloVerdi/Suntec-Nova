import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, MapPin, Phone, ArrowRight } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessSteps from "@/components/sections/ProcessSteps";
import FAQ from "@/components/sections/FAQ";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/config/site";
import { landingPages } from "@/config/landingpages";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) return {};
  const url = `${siteConfig.website}/${page.slug}`;
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.title, description: page.description, url, images: [page.image] },
  };
}

export default async function LandingPageView({ params }: Props) {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) notFound();

  const url = `${siteConfig.website}/${page.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: (page.label ?? (page.area ? `${page.service} ${page.area}` : page.service)),
    serviceType: page.service,
    description: page.description,
    url,
    provider: { "@type": "LocalBusiness", "@id": siteConfig.website, name: siteConfig.companyName },
    areaServed: page.area
      ? { "@type": "Place", name: page.area }
      : ["Hanau", "Frankfurt am Main", "Offenbach am Main", "Aschaffenburg", "Main-Kinzig-Kreis", "Rhein-Main-Gebiet"].map(
          (n) => ({ "@type": "Place", name: n }),
        ),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: siteConfig.website },
      { "@type": "ListItem", position: 2, name: page.h1, item: url },
    ],
  };

  return (
    <>
      {[serviceSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* HERO */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ backgroundImage: `url('${page.image}')`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(7,20,40,0.92) 0%, rgba(14,34,68,0.84) 100%)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <nav className="flex items-center gap-2 mb-4 text-sm text-white/60" aria-label="Brotkrumen">
              <Link href="/" className="hover:text-white transition-colors">Startseite</Link>
              <span>/</span>
              <span className="text-white">{(page.label ?? (page.area ? `${page.service} ${page.area}` : page.service))}</span>
            </nav>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-bold uppercase tracking-widest"
              style={{ background: "rgba(245,168,0,0.2)", color: "#ffc324" }}
            >
              <MapPin className="w-3.5 h-3.5" />
              {page.area ? `${page.area} · Komplettservice aus einer Hand` : "Hanau & Rhein-Main · Komplettservice aus einer Hand"}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">{page.h1}</h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8">{page.intro}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton href="/kontakt" size="lg" arrow>
                Kostenlose Erstberatung anfragen
              </CTAButton>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS + TEXT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#071428] mb-6">{page.sectionTitle}</h2>
            {page.sectionText.map((t, i) => (
              <p key={i} className="text-slate-600 leading-relaxed mb-4">{t}</p>
            ))}
            {page.localTitle && (
              <>
                <h2 className="text-2xl font-bold text-[#071428] mt-10 mb-4">{page.localTitle}</h2>
                {page.localText?.map((t, i) => (
                  <p key={i} className="text-slate-600 leading-relaxed mb-4">{t}</p>
                ))}
              </>
            )}
          </div>
          <div className="space-y-6 h-fit">
          {page.photo && (
            <figure className="rounded-2xl overflow-hidden border border-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.photo.src} alt={page.photo.alt} loading="lazy" className="w-full h-72 object-cover" />
              <figcaption className="text-xs text-slate-500 px-4 py-2 bg-white">{page.photo.alt}</figcaption>
            </figure>
          )}
          <div className="rounded-2xl bg-[#f8fafc] border border-slate-100 p-8 h-fit">
            <h3 className="text-lg font-bold text-[#071428] mb-5">Ihre Vorteile mit SunTec Nova</h3>
            <ul className="space-y-4">
              {page.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-slate-700">
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#f5a800" }} />
                  <span>{h}</span>
                </li>
              ))}
              <li className="flex gap-3 text-slate-700">
                <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#f5a800" }} />
                <span>Eigene Elektriker, Heizungsbauer, Monteure und Energieberatung</span>
              </li>
              <li className="flex gap-3 text-slate-700">
                <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#f5a800" }} />
                <span>Von der Anfrage bis zur fertigen Montage in maximal 2 Wochen</span>
              </li>
            </ul>
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm font-semibold text-[#071428] mb-3">Passend dazu</p>
              <div className="flex flex-wrap gap-2">
                {page.related.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#f5a800] transition-colors"
                  >
                    {r.label}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      <ProcessSteps />

      <FAQ
        items={page.faq}
        title={page.area ? `Fragen zu ${page.service} in ${page.area}` : `Fragen zu ${page.label ?? page.service}`}
      />

      <section id="kontakt" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Kostenlose Erstberatung"
            title="Jetzt unverbindlich beraten lassen"
            subtitle={`Rufen Sie uns an (${siteConfig.phoneDisplay}, Mo–Fr 9–17 Uhr) oder schreiben Sie uns – wir melden uns schnell zurück.`}
          />
          <ContactForm />
        </div>
      </section>
    </>
  );
}
