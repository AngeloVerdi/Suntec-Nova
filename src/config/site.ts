// ─────────────────────────────────────────────────────────────
// ZENTRALE KONFIGURATIONSDATEI – hier alle Daten anpassen
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  companyName: "SunTec Nova GmbH",
  tagline: "Photovoltaik & Wärmepumpen aus einer Hand",
  slogan: "Kosten senken, Sonne nutzen!",
  logo: "https://cdn.prod.website-files.com/667abfd141bd9d4cbe13fa2a/67e3cef18d07f5d32a193390_Suntec%20Nova%20LOGO.png",
  businessCard: "https://cdn.prod.website-files.com/667abfd141bd9d4cbe13fa2a/667ac262feb688dc29235859_neu%20suntec%20nova%20visitenlarte%20mit%20gelb.png",
  phone: "+4915206066696",
  phoneDisplay: "0152 06066696",
  email: "info@suntec-nova.de",
  website: "https://www.suntec-nova.de",
  street: "Im Schloßhof 5",
  postalCode: "63450",
  city: "Hanau",
  state: "Hessen",
  country: "Deutschland",
  mainRegion: "Rhein-Main-Gebiet",
  whatsapp: "4915206066696",
  vatId: "DE368162960",
  foundedYear: "2024",

  // Gründer / Ansprechpartner
  founder: {
    name: "Angelov Ivan Iliev",
    role: "Gründer & Geschäftsführer",
    bio: "Angelov Ivan Iliev gründete SunTec Nova mit einer klaren Vision: Hausbesitzern im Rhein-Main-Gebiet einen ehrlichen, kompetenten Partner für die Energiewende zu bieten. Mit einem eigenen Team aus Elektrikern, Heizungsbauern, Monteuren und Energieberatung begleitet SunTec Nova Privat- und Gewerbekunden von der ersten Beratung bis zur fertigen Anlage.",
    image: "/images/team/angelo.jpg", // Bitte eigenes Foto hinterlegen
  },

  // Social Media
  social: {
    youtube: "https://www.youtube.com/@suntecnova",
    facebook: "https://www.facebook.com/suntecnova",
    instagram: "https://www.instagram.com/suntecnova/",
  },

  // Partner-Logos
  partners: [
    {
      name: "Bosch",
      logo: "/images/partners/bosch.png",
    },
    {
      name: "Huawei",
      logo: "/images/partners/huawei.png",
    },
    {
      name: "Sungrow",
      logo: "/images/partners/sungrow.svg",
    },
    {
      name: "Fronius",
      logo: "/images/partners/fronius.svg",
    },
    {
      name: "AlphaESS",
      logo: "/images/partners/alphaess.webp",
    },
    {
      name: "Bauer Solar",
      logo: "/images/partners/bauersolar.svg",
    },
    {
      name: "Trina Solar",
      logo: "/images/partners/trina.png",
    },
    {
      name: "Aiko Solar",
      logo: "/images/partners/aiko.png",
    },
  ],

  serviceAreas: [
    { name: "Hanau", slug: "hanau" },
    { name: "Main-Kinzig-Kreis", slug: "main-kinzig-kreis" },
    { name: "Aschaffenburg", slug: "aschaffenburg" },
    { name: "Offenbach", slug: "offenbach" },
    { name: "Frankfurt am Main", slug: "frankfurt" },
    { name: "Gelnhausen", slug: "gelnhausen" },
    { name: "Maintal", slug: "maintal" },
    { name: "Rodgau", slug: "rodgau" },
    { name: "Seligenstadt", slug: "seligenstadt" },
    { name: "Rödermark", slug: "roedermark" },
    { name: "Dreieich", slug: "dreieich" },
    { name: "Mühlheim am Main", slug: "muehlheim" },
  ],

  mainKeywords: [
    "Wärmepumpe Hanau",
    "Photovoltaik Hanau",
    "Wärmepumpe Rhein-Main",
    "Photovoltaik Rhein-Main",
    "Wärmepumpe Main-Kinzig-Kreis",
    "Photovoltaik Main-Kinzig-Kreis",
    "Wärmepumpe Aschaffenburg",
    "Photovoltaik Aschaffenburg",
    "Wärmepumpe Frankfurt Umgebung",
    "Energieberatung Hanau",
    "Solar Anlage Hanau",
    "Heizung modernisieren Rhein-Main",
  ],

  services: [
    {
      id: "photovoltaik",
      title: "Photovoltaik",
      shortTitle: "PV-Anlage",
      slug: "/photovoltaik",
      description:
        "Eigenstrom produzieren, Stromkosten dauerhaft senken. Wir planen und installieren Ihre Photovoltaikanlage – von der Beratung bis zur Inbetriebnahme.",
      icon: "Sun",
    },
    {
      id: "waermepumpe",
      title: "Wärmepumpe",
      shortTitle: "Wärmepumpe",
      slug: "/waermepumpe",
      description:
        "Heizen mit erneuerbarer Energie. Wir beraten, planen und installieren Ihre Wärmepumpe – ideal kombiniert mit Ihrer Photovoltaikanlage.",
      icon: "Thermometer",
    },
    {
      id: "speicher",
      title: "Stromspeicher",
      shortTitle: "Batteriespeicher",
      slug: "/photovoltaik#speicher",
      description:
        "Mit einem Batteriespeicher nutzen Sie Ihren Solarstrom rund um die Uhr – auch nachts und an bewölkten Tagen.",
      icon: "Battery",
    },
    {
      id: "wartung",
      title: "Wartung & Reinigung",
      shortTitle: "Wartung",
      slug: "/wartung",
      description:
        "Regelmäßige Wartung und professionelle Reinigung sichern die volle Leistungsfähigkeit Ihrer PV-Anlage über die gesamte Laufzeit.",
      icon: "Wrench",
    },
    {
      id: "beratung",
      title: "Energieberatung",
      shortTitle: "Beratung",
      slug: "/kontakt",
      description:
        "Persönliche Vor-Ort-Beratung im Rhein-Main-Gebiet. Wir analysieren Ihre Situation und zeigen Ihnen den wirtschaftlichsten Weg zur Energieunabhängigkeit.",
      icon: "ClipboardList",
    },
  ],

  faqItems: [
    {
      question: "Welche Wärmepumpen-Hersteller bietet SunTec Nova an?",
      answer:
        "Wir arbeiten herstellerunabhängig und können Wärmepumpen aller auf dem deutschen Markt verfügbaren Hersteller anbieten – zum Beispiel Vaillant, Viessmann, Bosch, Buderus, Stiebel Eltron, WOLF, alpha innotec, Daikin, Panasonic, Mitsubishi Electric, Samsung, LG, NIBE oder Roth. Sie entscheiden, welchen Hersteller Sie bevorzugen; gerne beraten wir Sie bei der Auswahl passend zu Immobilie, Energiebedarf und Budget.",
    },
    {
      question: "Was kostet eine Wärmepumpe?",
      answer:
        "Die Gesamtkosten für eine Wärmepumpe liegen je nach Typ und Gebäudegröße bei ca. 15.000 bis 35.000 Euro vor Förderung. Durch staatliche Förderung (BEG) erhalten Sie aktuell bis zu 70 % der förderfähigen Kosten als Zuschuss. Netto investieren viele Eigentümer damit deutlich weniger als erwartet. Wir erstellen Ihnen eine konkrete Kostenschätzung – kostenlos und unverbindlich.",
    },
    {
      question: "Lohnt sich eine Wärmepumpe im Altbau?",
      answer:
        "Ja – wenn das Gebäude bestimmte energetische Mindestvoraussetzungen erfüllt. Entscheidend sind der Dämmzustand und das Heizsystem. Moderne Wärmepumpen arbeiten auch bei älteren Heizkörpern wirtschaftlich. Wir prüfen Ihren Altbau kostenlos vor Ort und sagen Ihnen, ob und welche Wärmepumpe für Sie Sinn ergibt.",
    },
    {
      question: "Kann ich Wärmepumpe und Photovoltaik kombinieren?",
      answer:
        "Absolut – das ist sogar die ideale Kombination. Ihre Photovoltaikanlage produziert tagsüber günstigen Eigenstrom, den die Wärmepumpe direkt nutzt. So sinken Ihre Betriebskosten erheblich. Wir planen beide Systeme aufeinander abgestimmt – für maximale Unabhängigkeit und maximale Einsparung.",
    },
    {
      question: "Welche Förderung gibt es?",
      answer:
        "Für Wärmepumpen gibt es aktuell die Bundesförderung Effiziente Gebäude (BEG) (Antrag bei der KfW vor Auftragsvergabe): Grundförderung von 30 %, Klimageschwindigkeitsbonus (derzeit 16 %) und ein nach Einkommen gestaffelter Bonus – zusammen in der Regel bis zu 70 % der förderfähigen Kosten (Stand Dezember 2026, die Sätze sinken ab 2027 schrittweise). Photovoltaikanlagen profitieren von Einspeisevergütung, Mehrwertsteuerbefreiung und attraktiven Finanzierungsangeboten der KfW. Wir begleiten Sie durch den gesamten Förderantragsprozess.",
    },
    {
      question: "Wie läuft die Installation ab?",
      answer:
        "1. Kostenloses Erstgespräch & Vor-Ort-Begehung. 2. Individuelles Angebot & Förderberatung. 3. Planung & Genehmigungen. 4. Installation durch unser Fachteam. 5. Inbetriebnahme, Einweisung & Übergabe. Sie haben von Anfang bis Ende einen persönlichen Ansprechpartner bei SunTec Nova.",
    },
    {
      question: "Wie lange dauert ein Projekt?",
      answer:
        "Schnell: Von der Anfrage bis zur fertigen Montage dauert es bei uns maximal 2 Wochen – mit eigenem Team und ohne lange Wartezeiten. Wir halten Sie jederzeit über den aktuellen Stand informiert.",
    },
    {
      question: "Für wen lohnt sich eine Photovoltaikanlage?",
      answer:
        "Grundsätzlich für jeden Hauseigentümer mit geeignetem Dach. Besonders wirtschaftlich ist eine PV-Anlage bei einem jährlichen Stromverbrauch ab 3.500 kWh, tagsüber anwesendem Haushalt oder Elektrofahrzeug. Die Amortisation liegt heute typischerweise bei 8 bis 12 Jahren – bei einer Anlagenlebensdauer von 25–30 Jahren.",
    },
    {
      question: "Was bringt ein Batteriespeicher?",
      answer:
        "Ein Speicher erhöht Ihren Eigenverbrauch von typischerweise 30 % auf bis zu 70–80 %. Das bedeutet: Sie kaufen deutlich weniger Strom vom Netz. Besonders in Kombination mit einer Wärmepumpe macht ein Speicher wirtschaftlich Sinn.",
    },
    {
      question: "Was kostet eine Photovoltaikanlage?",
      answer:
        "Eine typische Photovoltaikanlage für ein Einfamilienhaus (6–10 kWp) kostet ca. 8.000 bis 18.000 Euro inklusive Installation. Der Preis hängt von Größe, Dach und Technik ab, den genauen Preis nennen wir Ihnen im kostenlosen Angebot. Seit Januar 2023 gilt 0 % Mehrwertsteuer auf PV-Anlagen. Mit einem Batteriespeicher kommen je nach Kapazität weitere ca. 5.000 bis 15.000 Euro hinzu. Wir erstellen Ihnen eine kostenlose Wirtschaftlichkeitsberechnung.",
    },
    {
      question: "Wie oft muss eine PV-Anlage gewartet werden?",
      answer:
        "Wir empfehlen eine professionelle Inspektion alle 2 Jahre sowie eine Reinigung nach Bedarf – mindestens einmal jährlich, in Regionen mit viel Staub oder Vogelkot öfter. Regelmäßige Wartung sichert die volle Leistung und die Garantieansprüche der Hersteller. SunTec Nova bietet Wartungs- und Reinigungsverträge an.",
    },
    {
      question: "In welchen Regionen ist SunTec Nova tätig?",
      answer:
        "Wir sind im gesamten Rhein-Main-Gebiet tätig: Hanau, Main-Kinzig-Kreis, Aschaffenburg, Offenbach, Frankfurt und Umgebung. Sprechen Sie uns an – wir kommen zu Ihnen.",
    },
    {
      question: "Wie schnell bekomme ich ein Angebot?",
      answer:
        "Nach Ihrem Erstgespräch und der Vor-Ort-Begehung erhalten Sie Ihr individuelles Angebot zügig – denn von der Anfrage bis zur fertigen Montage vergehen bei uns maximal 2 Wochen. Kontaktieren Sie uns – wir melden uns schnell.",
    },
  ],

  testimonials: [] as { name: string; location: string; rating: number; text: string; project: string; placeholder?: boolean }[],

  processSteps: [
    {
      step: "01",
      title: "Kostenlose Erstberatung",
      description:
        "Telefonisch, im Büro in Hanau oder bei Ihnen vor Ort: Wir besprechen Ziele, Verbrauch, Gebäude und Budget – kostenlos und unverbindlich.",
    },
    {
      step: "02",
      title: "Individuelle Planung und Angebotserstellung",
      description:
        "Wir planen Ihre Anlage passend zu Gebäude, Verbrauch und Budget – herstellerunabhängig, mit transparentem Angebot.",
    },
    {
      step: "03",
      title: "Fördermöglichkeiten und Förderanträge",
      description:
        "Wir zeigen Ihnen passende Förderprogramme und kümmern uns mit unserer eigenen Energieberatung um Ihre Förderanträge.",
    },
    {
      step: "04",
      title: "Lieferung sämtlicher Komponenten",
      description:
        "Module, Wechselrichter, Speicher, Wärmepumpe, Wallbox und Zubehör – nach Ihren Wünschen ausgewählt und komplett geliefert.",
    },
    {
      step: "05",
      title: "Fachgerechte Montage und Elektroinstallation",
      description:
        "Unsere eigenen Monteure, Elektriker und Heizungsbauer installieren Ihre Anlage sauber, termingerecht und nach den geltenden Normen.",
    },
    {
      step: "06",
      title: "Zählerschrankmodernisierung",
      description:
        "Wenn nötig, erneuern oder erweitern wir Ihren Zählerschrank – vom eigenen Elektriker, abgestimmt mit dem Netzbetreiber.",
    },
    {
      step: "07",
      title: "Anmeldung beim Netzbetreiber",
      description:
        "Wir übernehmen die Anmeldung Ihrer Anlage beim Netzbetreiber und die nötigen Formalitäten.",
    },
    {
      step: "08",
      title: "Inbetriebnahme und Abnahme",
      description:
        "Wir nehmen Ihre Anlage in Betrieb, führen die Abnahme durch und erklären Ihnen alles verständlich.",
    },
    {
      step: "09",
      title: "Wartung, Service und Kundenbetreuung",
      description:
        "Auch nach der Installation sind wir Ihr Ansprechpartner – für Wartung, Service, Fragen und Erweiterungen.",
    },
  ],

  certifications: [
    "Eigene Elektriker",
    "Eigene Heizungsbauer",
    "Eigene Monteure",
    "Eigene Energieberatung",
    "Herstellerunabhängig",
    "Komplettservice aus einer Hand",
  ],

  seo: {
    home: {
      title: "Photovoltaik & Wärmepumpe Hanau | SunTec Nova GmbH",
      description:
        "Komplettservice für Photovoltaik, Wärmepumpe, Speicher und Wallbox – von der Beratung bis zur Inbetriebnahme. Herstellerunabhängig, Hanau & Rhein-Main.",
      keywords:
        "Photovoltaik Hanau, Wärmepumpe Hanau, Solar Rhein-Main, Energieberatung Hanau, SunTec Nova",
    },
    waermepumpe: {
      title: "Wärmepumpe Hanau: Förderung & Einbau",
      description:
        "Wärmepumpe in Hanau & Rhein-Main: kostenlose Eignungsprüfung, Förderantrag und Einbau durch unser eigenes Fachteam. Herstellerunabhängig.",
      keywords:
        "Wärmepumpe Hanau, Wärmepumpe Main-Kinzig-Kreis, Wärmepumpe Aschaffenburg, Wärmepumpe Rhein-Main, BEG Förderung, Vaillant Wärmepumpe Hanau, Viessmann Wärmepumpe, Bosch Wärmepumpe, Buderus Wärmepumpe, Stiebel Eltron Wärmepumpe, Daikin Wärmepumpe, Wärmepumpe herstellerunabhängig",
    },
    photovoltaik: {
      title: "Photovoltaik Hanau & Rhein-Main – mit Speicher",
      description:
        "Photovoltaik in Hanau, Offenbach, Aschaffenburg und Frankfurt Umgebung – eigenen Strom erzeugen, Kosten senken. 0 % MwSt. Kostenlose Beratung. ☎ 0152 06066696",
      keywords:
        "Photovoltaik Hanau, Solaranlage Rhein-Main, Photovoltaik Main-Kinzig-Kreis, Solar Frankfurt Umgebung, PV Anlage",
    },
    ueberUns: {
      title: "Über uns – Fachbetrieb aus Hanau",
      description:
        "SunTec Nova GmbH aus Hanau: herstellerunabhängiger Fachbetrieb für Photovoltaik, Wärmepumpen, Speicher und Elektro. Gegründet von Angelov Ivan Iliev.",
      keywords:
        "SunTec Nova, Angelov Ivan Iliev, Energiepartner Hanau, Fachbetrieb Photovoltaik Wärmepumpe Hanau",
    },
    kontakt: {
      title: "Kontakt & kostenlose Beratung in Hanau",
      description:
        "Kostenlose Beratung zu Photovoltaik, Wärmepumpe und Speicher in Hanau und im Rhein-Main-Gebiet. ☎ 0152 06066696, WhatsApp oder Formular.",
      keywords:
        "Kontakt SunTec Nova, Energieberatung Hanau, Solar Wärmepumpe Beratung, Anfrage Photovoltaik",
    },
    foerderung: {
      title: "Förderung Wärmepumpe & Photovoltaik – BEG, KfW",
      description:
        "Alle aktuellen Förderprogramme für Photovoltaik und Wärmepumpen: BEG bis 70 %, KfW-Kredit, 0 % MwSt. Förderanträge mit unserer eigenen Energieberatung.",
      keywords:
        "Förderung Wärmepumpe, BEG Förderung, KfW Photovoltaik, Bundesförderung Effiziente Gebäude, Heizungsförderung Hanau",
    },
    referenzen: {
      title: "Projekte – Photovoltaik & Wärmepumpe Hanau",
      description:
        "Echte Projektfotos von SunTec Nova: Photovoltaik, Wärmepumpen, Zählerschränke und Wallboxen aus Hanau, dem Main-Kinzig-Kreis und dem Rhein-Main-Gebiet.",
      keywords:
        "Referenzen Photovoltaik Hanau, Projekte Wärmepumpe Rhein-Main, SunTec Nova Erfahrungen",
    },
    wartung: {
      title: "Wartung & Reinigung von PV-Anlagen in Hanau",
      description:
        "Professionelle Wartung und Reinigung Ihrer Photovoltaikanlage im Rhein-Main-Gebiet. Regelmäßige Inspektion sichert volle Leistung und Garantieansprüche.",
      keywords:
        "PV Anlage Wartung Hanau, Photovoltaik Reinigung Rhein-Main, Solar Wartungsvertrag",
    },
  },
};

export type SiteConfig = typeof siteConfig;
