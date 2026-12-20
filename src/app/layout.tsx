import type { Metadata } from "next";
import "./globals.css";
import ConditionalLayout from "@/components/layout/ConditionalLayout";
import ConsentAnalytics from "@/components/analytics/ConsentAnalytics";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.website),
  verification: { other: { "msvalidate.01": "4062838A4039CCB92750E49DBCE25BCE" } },
  title: {
    default: siteConfig.seo.home.title,
    template: "%s | SunTec Nova",
  },
  description: siteConfig.seo.home.description,
  keywords: siteConfig.seo.home.keywords,
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteConfig.website,
    siteName: siteConfig.companyName,
    title: siteConfig.seo.home.title,
    description: siteConfig.seo.home.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.home.title,
    description: siteConfig.seo.home.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: siteConfig.website,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Electrician", "HVACBusiness"],
  "@id": siteConfig.website,
  name: siteConfig.companyName,
  legalName: siteConfig.companyName,
  alternateName: ["SunTec Nova", "SUNTEC NOVA"],
  description:
    "SunTec Nova GmbH aus Hanau: Photovoltaik, Wärmepumpen, Stromspeicher, Wallboxen, Notstrom, Elektroinstallation und Zählerschrank aus einer Hand – mit eigenen Elektrikern, Heizungsbauern, Monteuren und eigener Energieberatung. Herstellerunabhängig, für Privat- und Gewerbekunden in Hanau und im Rhein-Main-Gebiet. Von der Anfrage bis zur fertigen Montage in maximal 2 Wochen.",
  vatID: siteConfig.vatId,
  founder: { "@type": "Person", name: siteConfig.founder.name, jobTitle: "Geschäftsführer" },
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+4915206066696", contactType: "customer service", areaServed: "DE", availableLanguage: ["de"] },
    { "@type": "ContactPoint", telephone: "+4915229009696", contactType: "sales", areaServed: "DE", availableLanguage: ["de"] },
  ],
  hasMap: "https://www.google.com/maps/search/?api=1&query=SunTec+Nova+GmbH+Im+Schlo%C3%9Fhof+5+63450+Hanau",
  slogan: "Komplettservice aus einer Hand – von der ersten Beratung bis zur fertigen Anlage",
  url: siteConfig.website,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  foundingDate: siteConfig.foundedYear,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.street,
    addressLocality: siteConfig.city,
    postalCode: siteConfig.postalCode,
    addressRegion: siteConfig.state,
    addressCountry: "DE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "50.1312",
    longitude: "8.9161",
  },
  areaServed: [
    ...siteConfig.serviceAreas.map((a) => ({ "@type": "Place", name: a.name })),
    { "@type": "Place", name: "Rhein-Main-Gebiet" },
  ],
  audience: [
    { "@type": "Audience", audienceType: "Privatkunden / Hauseigentümer" },
    { "@type": "BusinessAudience", audienceType: "Gewerbe- und Industriekunden" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Energieleistungen",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Photovoltaik Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wärmepumpe Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Energieberatung" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Stromspeicher / Batteriespeicher" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wallbox Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Elektroinstallation und Zählerschrank" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Notstrom und Ersatzstrom" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Smart Home" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kostenlose Erstberatung" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Planung und Angebotserstellung" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Unterstützung bei Förderanträgen" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Anmeldung beim Netzbetreiber" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Inbetriebnahme und Abnahme" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kundenbetreuung nach der Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wartung und Reinigung von PV-Anlagen" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Photovoltaik und Energiekonzepte für Gewerbe" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Zählerschrankmodernisierung" } },
    ],
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [
    siteConfig.social.instagram,
    siteConfig.social.youtube,
    "https://de.trustpilot.com/review/suntec-nova.de",
    "https://g.page/r/CULhb77Pv6_oEBM",
  ],
  logo: `${siteConfig.website}/logo.png`,
  image: `${siteConfig.website}/logo.png`,
  knowsAbout: [
    "Photovoltaik", "Wärmepumpe", "Stromspeicher", "Wallbox", "Elektroinstallation", "Notstrom",
    "Photovoltaik für Gewerbe", "Energiekonzepte", "Ladeinfrastruktur",
    "AIKO", "BAUER Solar", "LONGi", "Jinko Solar", "Trina Solar", "JA Solar", "Canadian Solar", "Qcells", "REC",
    "GoodWe", "Huawei", "Sungrow", "Fronius", "SMA", "SolarEdge", "KOSTAL", "Enphase",
    "BYD", "AlphaESS", "sonnen", "Tesla", "Pylontech", "KEBA",
    "Roth", "Vaillant", "Viessmann", "Bosch", "Buderus", "Stiebel Eltron", "WOLF", "Weishaupt", "alpha innotec", "NOVELAN", "WATERKOTTE", "Kermi", "Brötje", "tecalor", "REMKO", "Solvis", "Dimplex", "Daikin", "Panasonic", "Mitsubishi Electric", "Samsung", "LG", "NIBE", "iDM", "OCHSNER", "LAMBDA", "Heliotherm", "Hoval", "ELCO", "Midea", "Toshiba", "Hitachi",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.website}#website`,
  url: siteConfig.website,
  name: "SunTec Nova",
  inLanguage: "de-DE",
  publisher: { "@id": siteConfig.website },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <link rel="alternate" type="text/plain" title="LLM-Kurzprofil" href="/llms.txt" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <ConditionalLayout>{children}</ConditionalLayout>
        <ConsentAnalytics />
      </body>
    </html>
  );
}
