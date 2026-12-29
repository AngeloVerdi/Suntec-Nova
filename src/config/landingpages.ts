// Regionale Landingpages und Leistungsseiten.
// Nur bestätigte Firmenangaben: Sitz Hanau, Einsatzgebiet Rhein-Main,
// eigenes Team (Elektriker, Heizungsbauer, Monteure, Energieberatung),
// herstellerunabhängig. Keine erfundenen Standorte, Preise oder Bewertungen.

export type LandingFaq = { question: string; answer: string };

export type LandingPage = {
  slug: string;
  kind: "region" | "leistung" | "gewerbe";
  service: "Photovoltaik" | "Wärmepumpe" | "Stromspeicher" | "Wallbox" | "Elektro" | "Notstrom" | "Komplettservice";
  area?: string;
  label?: string;
  title: string; // <title>
  description: string; // meta description
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  photo?: { src: string; alt: string };
  highlights: string[];
  sectionTitle: string;
  sectionText: string[];
  localTitle?: string;
  localText?: string[];
  faq: LandingFaq[];
  related: { href: string; label: string }[];
};

const kontaktFaq: LandingFaq = {
  question: "Wie läuft die Zusammenarbeit mit SunTec Nova ab?",
  answer:
    "Sie haben einen Ansprechpartner von der kostenlosen Erstberatung bis zur Abnahme: Planung und Angebot, Förderanträge mit unserer eigenen Energieberatung, Anmeldungen, Lieferung aller Komponenten, Montage durch unser eigenes Team, Elektroarbeiten und Zählerschrank, Anmeldung beim Netzbetreiber, Inbetriebnahme und Betreuung danach.",
};

export const landingPages: LandingPage[] = [
  // ─── Photovoltaik regional ────────────────────────────────────────────────
  {
    slug: "photovoltaik-frankfurt",
    kind: "region",
    service: "Photovoltaik",
    area: "Frankfurt am Main",
    title: "Photovoltaik Frankfurt – Komplettservice aus einer Hand",
    description:
      "Photovoltaikanlage in Frankfurt am Main: Beratung, Planung, Förderung, Montage, Zählerschrank und Netzanmeldung aus einer Hand. SunTec Nova aus Hanau.",
    h1: "Photovoltaik in Frankfurt am Main – von der Beratung bis zur fertigen Anlage",
    intro:
      "Sie möchten in Frankfurt eine Solaranlage auf Ihr Einfamilienhaus, Mehrfamilienhaus oder Gewerbedach bringen? SunTec Nova aus Hanau plant und installiert Ihre Photovoltaikanlage mit eigenem Team – inklusive Speicher, Wallbox, Zählerschrank und Anmeldung beim Netzbetreiber.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Photovoltaik-Montage durch SunTec Nova im Rhein-Main-Gebiet",
    photo: { src: "/images/projekte/photovoltaik-full-black-ziegeldach-wohnhaus-suntec-nova-hanau.jpg", alt: "Photovoltaikanlage mit Full-Black-Modulen auf einem Ziegeldach – Projekt von SunTec Nova" },
    highlights: [
      "Kostenlose Erstberatung bei Ihnen vor Ort in Frankfurt",
      "Freie Herstellerwahl, z. B. Module von AIKO, LONGi oder Trina Solar und Wechselrichter von Huawei, SMA oder Fronius",
      "Eigene Elektriker für Zählerschrank und Anschluss",
      "Anmeldung beim Netzbetreiber und Inbetriebnahme inklusive",
    ],
    sectionTitle: "Ihre Solaranlage in Frankfurt – alles aus einer Hand",
    sectionText: [
      "In Frankfurt sind die Dächer so unterschiedlich wie die Stadtteile: Reihenhäuser mit kleinen Dachflächen, Altbauten mit Gauben, Flachdächer auf Gewerbe- und Mehrfamilienhäusern. Wir prüfen Dach, Verbrauch und Elektrik vor Ort und planen die Anlage passend – mit oder ohne Stromspeicher.",
      "Weil wir herstellerunabhängig arbeiten, schlagen wir Ihnen die Komponenten vor, die zu Ihrem Gebäude und Budget passen, statt eine feste Marke zu verkaufen.",
    ],
    localTitle: "Förderung in Frankfurt: Klimabonus der Stadt",
    localText: [
      "Die Stadt Frankfurt fördert mit dem Programm „Klimabonus“ unter anderem die Nutzung von Solarenergie. Die aktuellen Bedingungen und Antragsunterlagen finden Sie beim Klimareferat der Stadt Frankfurt (frankfurt.de/klimabonus).",
      "Wir prüfen mit unserer eigenen Energieberatung, welche Programme für Sie in Frage kommen, und unterstützen Sie bei den Anträgen. Wichtig: Viele Förderungen müssen vor der Beauftragung beantragt werden – sprechen Sie uns deshalb früh an.",
    ],
    faq: [
      {
        question: "Installiert SunTec Nova auch in Frankfurt?",
        answer:
          "Ja. Unser Sitz ist in Hanau, wir installieren im gesamten Rhein-Main-Gebiet – auch in allen Frankfurter Stadtteilen.",
      },
      {
        question: "Was kostet eine Photovoltaikanlage in Frankfurt?",
        answer:
          "Der Preis hängt von Anlagengröße, Dach, Speicher und Zustand des Zählerschranks ab. Nach der kostenlosen Vor-Ort-Beratung erhalten Sie ein transparentes Angebot. Seit 2023 fällt auf Photovoltaikanlagen für Wohngebäude in der Regel 0 % Mehrwertsteuer an.",
      },
      {
        question: "Gibt es in Frankfurt eine Förderung für Photovoltaik?",
        answer:
          "Die Stadt Frankfurt hat mit dem Klimabonus ein eigenes Förderprogramm. Ob und in welcher Höhe es für Ihr Vorhaben gilt, prüfen wir gemeinsam mit Ihnen vor Auftragsvergabe.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/stromspeicher", label: "Stromspeicher" },
      { href: "/waermepumpe-frankfurt", label: "Wärmepumpe Frankfurt" },
      { href: "/foerderung", label: "Förderung" },
    ],
  },
  {
    slug: "photovoltaik-offenbach",
    kind: "region",
    service: "Photovoltaik",
    area: "Offenbach am Main",
    title: "Photovoltaik Offenbach: Solaranlage aus einer Hand",
    description:
      "Photovoltaik in Offenbach am Main: Beratung, Planung, Förderung, Montage und Anmeldung bei den Energienetzen Offenbach – vom Fachbetrieb aus Hanau.",
    h1: "Photovoltaik in Offenbach – Ihre Solaranlage aus einer Hand",
    intro:
      "Ob Offenbach, Mühlheim, Obertshausen, Heusenstamm oder Dietzenbach: SunTec Nova begleitet Sie von der kostenlosen Erstberatung bis zur fertigen Photovoltaikanlage – mit eigenen Elektrikern, Monteuren und eigener Energieberatung.",
    image: "/images/hero.jpg",
    imageAlt: "Photovoltaikanlage auf einem Wohnhaus im Rhein-Main-Gebiet",
    photo: { src: "/images/projekte/photovoltaikanlage-ziegeldach-um-dachfenster-suntec-nova-hanau.jpg", alt: "Photovoltaikanlage um Dachfenster herum geplant – Projekt von SunTec Nova" },
    highlights: [
      "Kurze Wege: Unser Sitz in Hanau liegt direkt neben Offenbach",
      "Planung mit oder ohne Speicher, auch für Ost-West-Dächer",
      "Zählerschrank-Erneuerung durch eigene Elektriker",
      "Netzbetreiber-Anmeldung, Inbetriebnahme und Abnahme",
    ],
    sectionTitle: "Solaranlage in Offenbach – geplant für Ihr Dach",
    sectionText: [
      "In Offenbach finden wir viele Altbaudächer mit Gauben, Kaminen und unterschiedlichen Dachneigungen. Deshalb planen wir die Modulbelegung individuell und prüfen vorab, ob Zählerschrank und Hausanschluss für die neue Anlage geeignet sind.",
      "Auf Wunsch kombinieren wir die Photovoltaikanlage mit Stromspeicher, Wallbox oder Wärmepumpe – so nutzen Sie möglichst viel Solarstrom selbst.",
    ],
    localTitle: "Photovoltaik in allen Offenbacher Stadtteilen",
    localText: [
      "Wir sind in ganz Offenbach im Einsatz – in der Innenstadt und im Nordend ebenso wie in Bürgel, Rumpenheim, Bieber, Lauterborn, Tempelsee, Rosenhöhe, Buchhügel und Waldheim.",
      "Die Anmeldung Ihrer Anlage beim Netzbetreiber Energienetze Offenbach und im Marktstammdatenregister übernehmen wir für Sie.",
      "Bundesweite Programme wie der KfW-Kredit und der 0-%-Mehrwertsteuersatz für Wohngebäude gelten auch in Offenbach. Welche weiteren Programme für Sie passen, prüft unsere Energieberatung.",
    ],
    faq: [
      {
        question: "Wie schnell kann SunTec Nova in Offenbach beraten?",
        answer:
          "Offenbach liegt direkt neben unserem Standort Hanau. Einen Termin für die kostenlose Erstberatung vereinbaren Sie telefonisch, per WhatsApp oder über das Kontaktformular.",
      },
      {
        question: "Lohnt sich ein Ost-West-Dach in Offenbach?",
        answer:
          "Ost-West-Dächer erzeugen Strom gleichmäßiger über den Tag verteilt, was gut zum Eigenverbrauch passt. Ob es sich in Ihrem Fall rechnet, zeigen wir Ihnen in der Planung.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/waermepumpe-offenbach", label: "Wärmepumpe Offenbach" },
      { href: "/zaehlerschrank-erneuern", label: "Zählerschrank erneuern" },
      { href: "/foerderung", label: "Förderung" },
    ],
  },
  {
    slug: "photovoltaik-aschaffenburg",
    kind: "region",
    service: "Photovoltaik",
    area: "Aschaffenburg",
    title: "Photovoltaik Aschaffenburg – Komplettservice | SunTec Nova",
    description:
      "Photovoltaik in Aschaffenburg und am bayerischen Untermain: Beratung, Planung, Montage, Speicher und Netzanmeldung aus einer Hand. SunTec Nova aus Hanau.",
    h1: "Photovoltaik in Aschaffenburg und am Untermain",
    intro:
      "Auch auf der bayerischen Seite des Mains sind wir für Sie da: In Aschaffenburg, Alzenau, Kahl, Karlstein, Großostheim und Umgebung planen und installieren wir Photovoltaikanlagen mit Speicher, Wallbox und Elektroarbeiten aus einer Hand.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Montage von Solarmodulen durch das SunTec-Nova-Team",
    photo: { src: "/images/projekte/pv-anlage-dach-mit-zwei-gauben-draufsicht-suntec-nova-hanau.jpg", alt: "PV-Anlage auf einem Dach mit zwei Gauben – Projekt von SunTec Nova" },
    highlights: [
      "Kostenlose Erstberatung in Aschaffenburg und Umgebung",
      "Herstellerunabhängige Auswahl von Modulen, Wechselrichtern und Speichern",
      "Eigene Elektriker für Zählerschrank und Anschluss",
      "Betreuung, Wartung und PV-Reinigung nach der Installation",
    ],
    sectionTitle: "Solaranlage für Aschaffenburg – sauber geplant",
    sectionText: [
      "Wir prüfen Dachfläche, Verschattung, Verbrauch und Zählerschrank und erstellen ein Angebot, das genau zu Ihrem Haus passt. Montage, Elektroarbeiten, Anmeldung und Inbetriebnahme kommen von uns – Sie haben einen Ansprechpartner für alles.",
    ],
    localTitle: "Solarkataster der Stadt Aschaffenburg",
    localText: [
      "Einen ersten Eindruck, wie gut Ihr Dach geeignet ist, gibt das Solarkataster der Stadt Aschaffenburg (aschaffenburg.de/solarkataster). Die genaue Planung machen wir anschließend bei Ihnen vor Ort.",
      "Da Aschaffenburg in Bayern liegt, können andere Landesprogramme gelten als in Hessen. Unsere Energieberatung prüft, welche Förderung für Sie in Frage kommt.",
    ],
    faq: [
      {
        question: "Arbeitet SunTec Nova auch in Bayern?",
        answer:
          "Ja. Von Hanau aus betreuen wir auch Aschaffenburg und den bayerischen Untermain.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/stromspeicher", label: "Stromspeicher" },
      { href: "/wallbox", label: "Wallbox" },
      { href: "/wartung", label: "Wartung & Reinigung" },
    ],
  },
  {
    slug: "photovoltaik-main-kinzig-kreis",
    kind: "region",
    service: "Photovoltaik",
    area: "Main-Kinzig-Kreis",
    title: "Photovoltaik Main-Kinzig-Kreis – SunTec Nova aus Hanau",
    description:
      "Photovoltaik im Main-Kinzig-Kreis: Maintal, Bruchköbel, Erlensee, Gelnhausen, Langenselbold und mehr. Beratung bis Inbetriebnahme aus einer Hand.",
    h1: "Photovoltaik im Main-Kinzig-Kreis – direkt aus Hanau",
    intro:
      "Hanau ist unser Zuhause. Im ganzen Main-Kinzig-Kreis – von Maintal, Bruchköbel, Erlensee und Großkrotzenburg bis Langenselbold, Gelnhausen und Schöneck – planen und installieren wir Photovoltaikanlagen, Speicher, Wallboxen und Wärmepumpen mit eigenem Team.",
    image: "/images/team.jpg",
    imageAlt: "Das Team von SunTec Nova aus Hanau",
    photo: { src: "/images/projekte/photovoltaikanlage-einfamilienhaus-satteldach-full-black-suntec-nova-hanau.jpg", alt: "Photovoltaikanlage auf einem Einfamilienhaus mit Satteldach – Projekt von SunTec Nova" },
    highlights: [
      "Regionaler Fachbetrieb mit Sitz in Hanau",
      "Eigene Elektriker, Heizungsbauer, Monteure und Energieberatung",
      "Schnelle Termine für Beratung und Service",
      "Herstellerunabhängig: passende Technik statt Einheitspaket",
    ],
    sectionTitle: "Kurze Wege, ein Ansprechpartner",
    sectionText: [
      "Als Betrieb aus Hanau sind wir schnell bei Ihnen – zur Beratung, zur Montage und auch später beim Service. Sie bekommen Planung, Förderanträge, Montage, Elektroarbeiten, Netzanmeldung und Inbetriebnahme aus einer Hand.",
    ],
    localTitle: "Förderung in Hanau und im Kreis",
    localText: [
      "Die Stadt Hanau und die Stadtwerke Hanau bieten ein Förderportal, das passende Zuschüsse und Darlehen für Ihr Vorhaben anzeigt. Wir prüfen mit Ihnen, welche Programme gelten, und unterstützen bei den Anträgen.",
    ],
    faq: [
      {
        question: "In welchen Orten im Main-Kinzig-Kreis ist SunTec Nova tätig?",
        answer:
          "Im gesamten Kreis, zum Beispiel in Hanau, Maintal, Bruchköbel, Erlensee, Großkrotzenburg, Rodenbach, Langenselbold, Nidderau, Schöneck und Gelnhausen.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik Hanau" },
      { href: "/waermepumpe", label: "Wärmepumpe Hanau" },
      { href: "/wallbox", label: "Wallbox" },
      { href: "/notstrom", label: "Notstrom" },
    ],
  },
  // ─── Wärmepumpe regional ──────────────────────────────────────────────────
  {
    slug: "waermepumpe-frankfurt",
    kind: "region",
    service: "Wärmepumpe",
    area: "Frankfurt am Main",
    title: "Wärmepumpe Frankfurt – Planung, Förderung, Einbau",
    description:
      "Wärmepumpe in Frankfurt: Beratung, Heizlast, Förderantrag, Einbau durch eigene Heizungsbauer und Elektriker. Komplettservice von SunTec Nova aus Hanau.",
    h1: "Wärmepumpe in Frankfurt – Komplettservice vom eigenen Team",
    intro:
      "Sie möchten Ihre Gas- oder Ölheizung in Frankfurt durch eine Wärmepumpe ersetzen? Wir übernehmen alles: Beratung, Planung, Förderanträge mit unserer eigenen Energieberatung, Einbau durch eigene Heizungsbauer, Elektroanschluss und Inbetriebnahme.",
    image: "/images/beratung.jpg",
    imageAlt: "Beratung zur Wärmepumpe durch SunTec Nova",
    photo: { src: "/images/projekte/waermepumpe-bosch-und-pv-anlage-einfamilienhaus-suntec-nova-hanau.jpg", alt: "Bosch-Wärmepumpe und Photovoltaikanlage an einem Einfamilienhaus – Projekt von SunTec Nova" },
    highlights: [
      "Eigene Heizungsbauer und Elektriker",
      "Förderanträge mit unserer eigenen Energieberatung",
      "Auch für Altbau und Bestandsgebäude",
      "Kombination mit Photovoltaik und Speicher möglich",
    ],
    sectionTitle: "Der Weg zu Ihrer Wärmepumpe",
    sectionText: [
      "Am Anfang steht die Frage, ob Ihr Gebäude für eine Wärmepumpe geeignet ist. Wir schauen uns Heizkörper, Dämmung und Verbrauch an und planen die passende Anlage – herstellerunabhängig, zum Beispiel mit Wärmepumpen von Bosch, Viessmann, Vaillant, Buderus, Stiebel Eltron, Daikin oder Roth – oder jedem anderen Hersteller Ihrer Wahl.",
      "Wichtig für die Förderung: Der Antrag muss in der Regel gestellt werden, bevor die Arbeiten beginnen. Unsere Energieberatung begleitet Sie dabei.",
    ],
    faq: [
      {
        question: "Funktioniert eine Wärmepumpe im Frankfurter Altbau?",
        answer:
          "In vielen Altbauten ja – entscheidend sind Heizlast, Heizkörper und Vorlauftemperatur. Das prüfen wir bei der kostenlosen Erstberatung.",
      },
      {
        question: "Wer kümmert sich um die Förderung?",
        answer:
          "Unsere eigene Energieberatung prüft die passenden Programme und unterstützt Sie bei den Anträgen.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/foerderung", label: "Förderung" },
      { href: "/photovoltaik-frankfurt", label: "Photovoltaik Frankfurt" },
      { href: "/energieberatung", label: "Energieberatung & Rechner" },
    ],
  },
  {
    slug: "waermepumpe-offenbach",
    kind: "region",
    service: "Wärmepumpe",
    area: "Offenbach am Main",
    title: "Wärmepumpe Offenbach – Heizungstausch aus einer Hand",
    description:
      "Wärmepumpe in Offenbach und im Kreis Offenbach: Planung, Förderantrag, Einbau und Elektroanschluss durch das eigene Team von SunTec Nova aus Hanau.",
    h1: "Wärmepumpe in Offenbach – Heizungstausch ohne Umwege",
    intro:
      "Vom ersten Gespräch bis zur warmen Wohnung: In Offenbach und Umgebung tauschen wir Ihre alte Heizung gegen eine Wärmepumpe – mit eigenen Heizungsbauern, Elektrikern und eigener Energieberatung.",
    image: "/images/foerderung.jpg",
    imageAlt: "Förderberatung für Wärmepumpen bei SunTec Nova",
    photo: { src: "/images/projekte/waermepumpe-bosch-luft-wasser-aussengeraet-suntec-nova-hanau.jpg", alt: "Außengerät einer Bosch-Luft-Wasser-Wärmepumpe – installiert von SunTec Nova" },
    highlights: [
      "Heizungstausch inklusive Elektroarbeiten",
      "Unterstützung bei Förderanträgen",
      "Herstellerunabhängige Auswahl der Wärmepumpe",
      "Betreuung und Service nach dem Einbau",
    ],
    sectionTitle: "Ein Team für Heizung und Strom",
    sectionText: [
      "Eine Wärmepumpe braucht beides: eine fachgerechte Heizungsinstallation und einen sauberen Elektroanschluss. Weil wir eigene Heizungsbauer und Elektriker haben, kommt beides aus einer Hand – ohne Abstimmungsprobleme zwischen verschiedenen Firmen.",
    ],
    faq: [
      {
        question: "Kann ich die Wärmepumpe mit meiner Solaranlage kombinieren?",
        answer:
          "Ja. Mit Photovoltaik und Speicher können Sie einen Teil des Stroms für die Wärmepumpe selbst erzeugen. Wir planen beides zusammen.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/photovoltaik-offenbach", label: "Photovoltaik Offenbach" },
      { href: "/foerderung", label: "Förderung" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  {
    slug: "waermepumpe-aschaffenburg",
    kind: "region",
    service: "Wärmepumpe",
    area: "Aschaffenburg",
    title: "Wärmepumpe Aschaffenburg – Beratung & Einbau | SunTec Nova",
    description:
      "Alte Heizung in Aschaffenburg gegen eine Wärmepumpe tauschen: Beratung, Planung, Einbau und Unterstützung bei der Förderung. SunTec Nova aus Hanau.",
    h1: "Wärmepumpe in Aschaffenburg",
    intro:
      "Sie möchten Ihre alte Heizung in Aschaffenburg gegen eine Wärmepumpe tauschen? SunTec Nova aus Hanau berät Sie, plant die passende Anlage und kümmert sich um den Einbau. Wir arbeiten herstellerunabhängig und wählen das Gerät passend zu Ihrem Haus aus.",
    image: "/images/beratung.jpg",
    imageAlt: "Beratung zur Wärmepumpe durch SunTec Nova",
    photo: { src: "/images/projekte/waermepumpe-bosch-luft-wasser-aussengeraet-suntec-nova-hanau.jpg", alt: "Außengerät einer Bosch-Luft-Wasser-Wärmepumpe – installiert von SunTec Nova" },
    highlights: [
      "Heizungstausch inklusive Elektroarbeiten",
      "Unterstützung bei Förderanträgen",
      "Herstellerunabhängige Auswahl der Wärmepumpe",
      "Kombination mit Photovoltaik und Speicher möglich",
    ],
    sectionTitle: "Förderung und eigener Solarstrom",
    sectionText: [
      "Unsere Energieberatung unterstützt Sie bei der Förderung. Auf Wunsch kombinieren wir die Wärmepumpe mit Photovoltaik und Stromspeicher, damit Sie eigenen Solarstrom zum Heizen nutzen können.",
    ],
    faq: [
      {
        question: "Kann ich die Wärmepumpe mit meiner Solaranlage kombinieren?",
        answer:
          "Ja. Mit Photovoltaik und Speicher können Sie einen Teil des Stroms für die Wärmepumpe selbst erzeugen. Wir planen beides zusammen.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/photovoltaik-aschaffenburg", label: "Photovoltaik Aschaffenburg" },
      { href: "/foerderung", label: "Förderung" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  {
    slug: "waermepumpe-main-kinzig-kreis",
    kind: "region",
    service: "Wärmepumpe",
    area: "Main-Kinzig-Kreis",
    title: "Wärmepumpe Main-Kinzig-Kreis – Heizung tauschen | SunTec Nova",
    description:
      "Wärmepumpe im Main-Kinzig-Kreis: Beratung, Förderung, Einbau und Elektroanschluss aus einer Hand – von Hanau über Maintal bis Gelnhausen. SunTec Nova.",
    h1: "Wärmepumpe im Main-Kinzig-Kreis",
    intro:
      "Von Hanau über Maintal bis Gelnhausen: Wir planen und bauen Wärmepumpen im ganzen Main-Kinzig-Kreis. Zuerst sehen wir uns Ihr Haus und Ihre jetzige Heizung an. Danach bekommen Sie ein Angebot, das zu Ihrem Gebäude passt.",
    image: "/images/foerderung.jpg",
    imageAlt: "Förderberatung für Wärmepumpen bei SunTec Nova",
    photo: { src: "/images/projekte/waermepumpe-bosch-und-pv-anlage-einfamilienhaus-suntec-nova-hanau.jpg", alt: "Bosch-Wärmepumpe und Photovoltaikanlage an einem Einfamilienhaus – Projekt von SunTec Nova" },
    highlights: [
      "Heizungstausch inklusive Elektroarbeiten",
      "Unterstützung bei Förderanträgen",
      "Herstellerunabhängige Auswahl der Wärmepumpe",
      "Betreuung und Service nach dem Einbau",
    ],
    sectionTitle: "Alles aus einer Hand",
    sectionText: [
      "Beratung, Förderung, Einbau und Elektroanschluss bekommen Sie bei uns aus einer Hand. Auch Photovoltaik, Stromspeicher und Wallbox sind möglich.",
    ],
    faq: [
      {
        question: "Wer kümmert sich um die Förderung?",
        answer:
          "Unsere eigene Energieberatung prüft die passenden Programme und unterstützt Sie bei den Anträgen.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/photovoltaik-main-kinzig-kreis", label: "Photovoltaik Main-Kinzig-Kreis" },
      { href: "/foerderung", label: "Förderung" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  // ─── Leistungsseiten ──────────────────────────────────────────────────────
  {
    slug: "stromspeicher",
    kind: "leistung",
    service: "Stromspeicher",
    title: "Stromspeicher Hanau – nachrüsten & neu planen",
    description:
      "Stromspeicher für Photovoltaik in Hanau und Rhein-Main: neu oder nachgerüstet, herstellerunabhängig (u. a. BYD, Huawei, Sungrow, sonnen), inkl. Elektroanschluss.",
    h1: "Stromspeicher für Ihre Photovoltaikanlage",
    intro:
      "Mit einem Stromspeicher nutzen Sie Ihren Solarstrom auch abends und nachts. Wir planen Speicher für neue Anlagen und rüsten bestehende Photovoltaikanlagen nach – herstellerunabhängig und mit eigenem Elektriker-Team.",
    image: "/images/pv-wartung.jpg",
    imageAlt: "Technik einer Photovoltaikanlage mit Speicher",
    photo: { src: "/images/projekte/zaehlerschrank-wechselrichter-stromspeicher-keller-installation-suntec-nova.jpg", alt: "Wechselrichter und neuer Zählerschrank im Keller – Installation von SunTec Nova" },
    highlights: [
      "Speicher für neue und bestehende PV-Anlagen",
      "Freie Herstellerwahl, z. B. BYD, Huawei, Sungrow, AlphaESS, sonnen, Tesla oder Pylontech",
      "Auf Wunsch mit Notstrom- oder Ersatzstromfunktion",
      "Anschluss, Anmeldung und Inbetriebnahme inklusive",
    ],
    sectionTitle: "Welcher Speicher passt zu Ihnen?",
    sectionText: [
      "Die richtige Speichergröße hängt von Ihrem Verbrauch, der Anlagengröße und Ihren Plänen ab – etwa einer Wallbox oder Wärmepumpe. Wir rechnen das bei der Beratung mit Ihnen durch, statt pauschal den größten Speicher zu verkaufen.",
      "Beim Nachrüsten prüfen wir, ob Ihr vorhandener Wechselrichter mit dem gewünschten Speicher zusammenarbeitet oder ob ein Hybridwechselrichter sinnvoll ist.",
    ],
    faq: [
      {
        question: "Kann ich einen Speicher nachrüsten?",
        answer:
          "In den meisten Fällen ja. Wir prüfen Wechselrichter, Zählerschrank und Platz und schlagen die passende Lösung vor.",
      },
      {
        question: "Liefert ein Speicher bei Stromausfall Strom?",
        answer:
          "Nicht automatisch. Dafür braucht es je nach System eine Notstrom- oder Ersatzstromlösung. Wir beraten Sie, welche Variante zu Ihrem Haus passt.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/notstrom", label: "Notstrom" },
      { href: "/wallbox", label: "Wallbox" },
      { href: "/energieberatung", label: "Wirtschaftlichkeitsrechner" },
    ],
  },
  {
    slug: "wallbox",
    kind: "leistung",
    service: "Wallbox",
    title: "Wallbox installieren Hanau – Laden mit Solarstrom",
    description:
      "Wallbox-Installation in Hanau und Rhein-Main: Beratung, Zählerschrank, Anschluss, Anmeldung beim Netzbetreiber und Kombination mit Photovoltaik. SunTec Nova.",
    h1: "Wallbox installieren – auf Wunsch mit Solarstrom laden",
    intro:
      "Wir installieren Ihre Wallbox fachgerecht – inklusive Zuleitung, Absicherung, Zählerschrank-Anpassung und Anmeldung beim Netzbetreiber. Mit einer Photovoltaikanlage laden Sie Ihr E-Auto mit eigenem Sonnenstrom.",
    image: "/images/hero.jpg",
    imageAlt: "E-Mobilität und Photovoltaik von SunTec Nova",
    photo: { src: "/images/projekte/wallbox-fronius-standsaeule-installation-hanau-suntec-nova.jpg", alt: "Fronius-Wallbox auf Standsäule – Installation von SunTec Nova" },
    highlights: [
      "Installation durch eigene Elektriker",
      "Prüfung von Zählerschrank und Hausanschluss",
      "Anmeldung beim Netzbetreiber",
      "PV-Überschussladen in Kombination mit Ihrer Solaranlage",
      "Freie Herstellerwahl, z. B. KEBA oder Fronius",
    ],
    sectionTitle: "Von der Beratung bis zum ersten Ladevorgang",
    sectionText: [
      "Wir klären vorab, wo die Wallbox hängen soll, wie die Leitung verlegt wird und ob der Zählerschrank angepasst werden muss. Danach installieren wir, melden die Wallbox an und nehmen sie mit Ihnen in Betrieb.",
    ],
    faq: [
      {
        question: "Muss eine Wallbox angemeldet werden?",
        answer:
          "Ladeeinrichtungen müssen beim Netzbetreiber angemeldet werden, größere Leistungen sind genehmigungspflichtig. Das übernehmen wir für Sie.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/stromspeicher", label: "Stromspeicher" },
      { href: "/zaehlerschrank-erneuern", label: "Zählerschrank" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  {
    slug: "zaehlerschrank-erneuern",
    kind: "leistung",
    service: "Elektro",
    title: "Zählerschrank erneuern Hanau – für PV, Wallbox & Wärmepumpe",
    description:
      "Zählerschrank erneuern in Hanau und Rhein-Main: für Photovoltaik, Wallbox und Wärmepumpe. Eigene Elektriker, Abstimmung mit dem Netzbetreiber. SunTec Nova.",
    h1: "Zählerschrank erneuern – für Photovoltaik, Wallbox und Wärmepumpe",
    intro:
      "Ein alter Zählerschrank ist oft der Grund, warum eine Photovoltaikanlage, Wallbox oder Wärmepumpe nicht sofort angeschlossen werden kann. Unsere eigenen Elektriker erneuern den Zählerschrank und stimmen alles mit dem Netzbetreiber ab.",
    image: "/images/pv-wartung.jpg",
    imageAlt: "Elektroarbeiten durch SunTec Nova",
    photo: { src: "/images/projekte/zaehlerschrank-neu-aufgebaut-elektroinstallation-hanau-suntec-nova.jpg", alt: "Neu aufgebauter Zählerschrank – Elektroinstallation von SunTec Nova" },
    highlights: [
      "Prüfung des bestehenden Zählerschranks",
      "Erneuerung nach den aktuellen technischen Anschlussbedingungen",
      "Abstimmung mit dem Netzbetreiber",
      "Ideal in Kombination mit PV, Wallbox oder Wärmepumpe",
    ],
    sectionTitle: "Wann muss der Zählerschrank erneuert werden?",
    sectionText: [
      "Häufig reicht der vorhandene Zählerplatz nicht mehr aus, wenn neue Verbraucher oder Erzeuger dazukommen – etwa eine Solaranlage, ein Speicher, eine Wallbox oder eine Wärmepumpe. Ob eine Erneuerung nötig ist, prüfen wir bei der Beratung.",
      "Weil Zählerschrank, Photovoltaik und Wärmepumpe bei uns aus einer Hand kommen, planen wir alles zusammen und vermeiden doppelte Arbeiten.",
    ],
    faq: [
      {
        question: "Was kostet ein neuer Zählerschrank?",
        answer:
          "Das hängt von Größe, Anzahl der Zähler und Zustand der vorhandenen Elektrik ab. Nach der Prüfung vor Ort erhalten Sie ein festes Angebot.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/wallbox", label: "Wallbox" },
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  {
    slug: "notstrom",
    kind: "leistung",
    service: "Notstrom",
    title: "Notstrom & Ersatzstrom mit Photovoltaik – Hanau",
    description:
      "Notstrom und Ersatzstrom für Ihr Haus: Photovoltaik mit Speicher und Umschalteinrichtung, geplant und installiert von SunTec Nova in Hanau und Rhein-Main.",
    h1: "Notstrom und Ersatzstrom für Ihr Zuhause",
    intro:
      "Mit Photovoltaik, Stromspeicher und der passenden Umschalttechnik versorgen Sie wichtige Verbraucher auch bei einem Stromausfall. Wir planen die Lösung, die zu Ihrem Haus passt, und installieren sie mit eigenen Elektrikern.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Photovoltaik mit Speicher für Notstrom",
    photo: { src: "/images/projekte/zaehlerschrank-wechselrichter-stromspeicher-keller-installation-suntec-nova.jpg", alt: "Wechselrichter- und Zählerschrank-Installation für PV mit Speicher – SunTec Nova" },
    highlights: [
      "Notstrom für ausgewählte Stromkreise oder Ersatzstrom fürs ganze Haus",
      "Planung passend zu Wechselrichter und Speicher",
      "Installation und Umschaltung durch eigene Elektriker",
      "Auch als Nachrüstung für bestehende Anlagen",
    ],
    sectionTitle: "Notstrom oder Ersatzstrom – was ist der Unterschied?",
    sectionText: [
      "Eine Notstromlösung versorgt meist einzelne Steckdosen oder Stromkreise. Ein Ersatzstromsystem trennt das Haus bei Netzausfall vom Netz und versorgt die Hausinstallation weiter. Welche Lösung sinnvoll ist, hängt von Ihren Geräten und Ihrem Speicher ab.",
    ],
    faq: [
      {
        question: "Kann ich Notstrom bei einer bestehenden Anlage nachrüsten?",
        answer:
          "Häufig ja – abhängig von Wechselrichter und Speicher. Wir prüfen Ihre Anlage und zeigen Ihnen die Möglichkeiten.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/stromspeicher", label: "Stromspeicher" },
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/zaehlerschrank-erneuern", label: "Zählerschrank" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  {
    slug: "photovoltaik-maintal",
    kind: "region",
    service: "Photovoltaik",
    area: "Maintal",
    title: "Photovoltaik Maintal – Solaranlage vom Nachbarn aus Hanau",
    description:
      "Photovoltaik in Maintal (Bischofsheim, Dörnigheim, Hochstadt, Wachenbuchen): Beratung, Planung, Förderung, Montage und Netzanmeldung aus einer Hand. SunTec Nova.",
    h1: "Photovoltaik in Maintal – Ihre Solaranlage aus einer Hand",
    intro:
      "Maintal grenzt direkt an Hanau – kürzer kann der Weg zu Ihrem Solarteur kaum sein. Ob Dörnigheim, Bischofsheim, Hochstadt oder Wachenbuchen: SunTec Nova plant und installiert Ihre Photovoltaikanlage mit eigenem Team, auf Wunsch mit Stromspeicher, Wallbox und neuem Zählerschrank.",
    image: "/images/hero.jpg",
    imageAlt: "Photovoltaik von SunTec Nova in Maintal",
    photo: { src: "/images/projekte/pv-anlage-neben-solarthermie-ziegeldach-draufsicht-suntec-nova-hanau.jpg", alt: "PV-Anlage neben vorhandener Solarthermie auf einem Ziegeldach – Projekt von SunTec Nova" },
    highlights: [
      "Kostenlose Erstberatung bei Ihnen vor Ort",
      "Freie Herstellerwahl – passend zu Wunsch und Budget",
      "Eigene Elektriker für Zählerschrank und Anschluss",
      "Anmeldung beim Netzbetreiber, Inbetriebnahme und Abnahme",
    ],
    sectionTitle: "Solaranlage in Maintal – passend zu Ihrem Haus",
    sectionText: [
      "In Maintal stehen viele Einfamilien-, Doppel- und Reihenhäuser, oft mit Gauben, Dachfenstern oder vorhandener Solarthermie. Wir planen die Modulbelegung um solche Hindernisse herum und prüfen, ob sich ein Speicher für Ihren Verbrauch lohnt.",
      "Weil wir herstellerunabhängig arbeiten, wählen wir Module, Wechselrichter und Speicher nach Ihren Wünschen und Ihrem Budget aus – statt eine feste Marke zu verkaufen.",
    ],
    localTitle: "Kurze Wege von Hanau nach Maintal",
    localText: [
      "Unser Büro im Hanauer Schloßhof liegt nur wenige Minuten von Maintal entfernt. Für die Erstberatung kommen wir zu Ihnen, und auch nach der Installation sind wir schnell erreichbar.",
      "Fördermöglichkeiten prüfen wir mit unserer eigenen Energieberatung. Seit 2023 gilt für Photovoltaikanlagen auf Wohngebäuden in der Regel 0 % Mehrwertsteuer.",
    ],
    faq: [
      {
        question: "Installiert SunTec Nova Photovoltaik in Maintal?",
        answer:
          "Ja. Wir installieren in allen Maintaler Stadtteilen – Bischofsheim, Dörnigheim, Hochstadt und Wachenbuchen – und im gesamten Main-Kinzig-Kreis.",
      },
      {
        question: "Lohnt sich eine PV-Anlage mit Speicher in Maintal?",
        answer:
          "Das hängt von Ihrem Verbrauch und Ihrem Dach ab. Wir rechnen beide Varianten in der kostenlosen Erstberatung durch.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/photovoltaik-main-kinzig-kreis", label: "Photovoltaik Main-Kinzig-Kreis" },
      { href: "/stromspeicher", label: "Stromspeicher" },
      { href: "/foerderung", label: "Förderung" },
    ],
  },
  {
    slug: "photovoltaik-rodgau",
    kind: "region",
    service: "Photovoltaik",
    area: "Rodgau",
    title: "Photovoltaik Rodgau – Komplettservice aus einer Hand",
    description:
      "Photovoltaik in Rodgau (Jügesheim, Dudenhofen, Nieder-Roden, Hainhausen, Weiskirchen): Planung, Förderung, Montage, Zählerschrank und Netzanmeldung. SunTec Nova.",
    h1: "Photovoltaik in Rodgau – von der Beratung bis zur fertigen Anlage",
    intro:
      "Für Hausbesitzer und Betriebe in Rodgau plant und installiert SunTec Nova Photovoltaikanlagen mit eigenem Team – in Jügesheim, Dudenhofen, Nieder-Roden, Ober-Roden, Hainhausen, Weiskirchen und Rollwald.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Photovoltaik von SunTec Nova in Rodgau",
    photo: { src: "/images/projekte/photovoltaik-reihenhaus-dach-und-terrassendach-suntec-nova-hanau.jpg", alt: "Photovoltaik auf Reihenhausdach und Terrassendach – Projekt von SunTec Nova" },
    highlights: [
      "Kostenlose Erstberatung bei Ihnen vor Ort",
      "Freie Herstellerwahl – passend zu Wunsch und Budget",
      "Eigene Elektriker für Zählerschrank und Anschluss",
      "Anmeldung beim Netzbetreiber, Inbetriebnahme und Abnahme",
    ],
    sectionTitle: "Ihre Solaranlage in Rodgau",
    sectionText: [
      "Ob Neubau, Bestandshaus oder Reihenhaus mit kleiner Dachfläche: Wir prüfen Dach, Verbrauch und Elektrik vor Ort und planen die Anlage so, dass möglichst viel Solarstrom im eigenen Haus genutzt wird – auf Wunsch mit Speicher, Wallbox und Wärmepumpe.",
      "Auch Gewerbedächer in Rodgau planen wir – mit individuellem Energiekonzept für niedrigere Energiekosten.",
    ],
    localTitle: "Rodgau und der Kreis Offenbach",
    localText: [
      "Von Hanau aus sind wir schnell in Rodgau. Wir arbeiten im gesamten Kreis Offenbach – auch in Seligenstadt, Hainburg, Dietzenbach und Heusenstamm.",
      "Förderprogramme prüfen wir mit unserer eigenen Energieberatung, bevor Sie einen Auftrag vergeben.",
    ],
    faq: [
      {
        question: "Arbeitet SunTec Nova in allen Rodgauer Stadtteilen?",
        answer:
          "Ja – in Jügesheim, Dudenhofen, Nieder-Roden, Ober-Roden, Hainhausen, Weiskirchen und Rollwald.",
      },
      {
        question: "Kann ich später einen Speicher nachrüsten?",
        answer:
          "In vielen Fällen ja. Wir planen die Anlage so, dass eine Nachrüstung möglich bleibt, und beraten Sie zu passenden Wechselrichtern.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/photovoltaik-seligenstadt", label: "Photovoltaik Seligenstadt" },
      { href: "/photovoltaik-offenbach", label: "Photovoltaik Offenbach" },
      { href: "/wallbox", label: "Wallbox" },
    ],
  },
  {
    slug: "photovoltaik-seligenstadt",
    kind: "region",
    service: "Photovoltaik",
    area: "Seligenstadt",
    title: "Photovoltaik Seligenstadt – Solaranlage aus einer Hand",
    description:
      "Photovoltaik in Seligenstadt, Froschhausen und Klein-Welzheim: Beratung, Planung, Förderung, Montage und Netzanmeldung durch das eigene Team von SunTec Nova.",
    h1: "Photovoltaik in Seligenstadt – Solarstrom für Ihr Zuhause",
    intro:
      "In Seligenstadt, Froschhausen und Klein-Welzheim begleitet SunTec Nova Sie von der kostenlosen Erstberatung bis zur fertigen Photovoltaikanlage – mit eigenen Elektrikern, Monteuren und eigener Energieberatung.",
    image: "/images/hero.jpg",
    imageAlt: "Photovoltaik von SunTec Nova in Seligenstadt",
    photo: { src: "/images/projekte/pv-anlage-flachdach-aufstaenderung-suntec-nova-hanau.jpg", alt: "PV-Anlage mit Aufständerung auf einem Flachdach – Projekt von SunTec Nova" },
    highlights: [
      "Kostenlose Erstberatung bei Ihnen vor Ort",
      "Freie Herstellerwahl – passend zu Wunsch und Budget",
      "Eigene Elektriker für Zählerschrank und Anschluss",
      "Anmeldung beim Netzbetreiber, Inbetriebnahme und Abnahme",
    ],
    sectionTitle: "Solaranlage in Seligenstadt – auch für besondere Dächer",
    sectionText: [
      "Neben klassischen Sattel- und Ziegeldächern planen wir auch Flachdächer mit Aufständerung sowie Dächer mit Gauben und Dachfenstern. Wir besprechen mit Ihnen, ob eine Ost-West- oder Süd-Ausrichtung für Ihren Verbrauch günstiger ist.",
      "Module, Wechselrichter und Speicher wählen wir herstellerunabhängig aus – passend zu Ihren Wünschen und Ihrem Budget.",
    ],
    localTitle: "Für Seligenstadt und das östliche Kreisgebiet",
    localText: [
      "Seligenstadt liegt zwischen Hanau und Aschaffenburg – beide Richtungen sind für uns kurze Wege. Wir arbeiten auch in Hainburg, Mainhausen und Rodgau.",
      "Bitte beachten Sie: Für Gebäude im historischen Stadtkern können denkmalrechtliche Vorgaben gelten. Das klären wir vor der Planung mit Ihnen.",
    ],
    faq: [
      {
        question: "Installiert SunTec Nova auch in Froschhausen und Klein-Welzheim?",
        answer:
          "Ja, in allen Seligenstädter Stadtteilen und im gesamten Kreis Offenbach.",
      },
      {
        question: "Was passiert, wenn mein Zählerschrank zu alt ist?",
        answer:
          "Dann erneuern unsere eigenen Elektriker den Zählerschrank und stimmen alles mit dem Netzbetreiber ab.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/photovoltaik-rodgau", label: "Photovoltaik Rodgau" },
      { href: "/photovoltaik-aschaffenburg", label: "Photovoltaik Aschaffenburg" },
      { href: "/zaehlerschrank-erneuern", label: "Zählerschrank" },
    ],
  },
  {
    slug: "photovoltaik-gelnhausen",
    kind: "region",
    service: "Photovoltaik",
    area: "Gelnhausen",
    title: "Photovoltaik Gelnhausen – Solaranlage im Main-Kinzig-Kreis",
    description:
      "Photovoltaik in Gelnhausen und im östlichen Main-Kinzig-Kreis: Beratung, Planung, Förderung, Montage und Netzanmeldung aus einer Hand. SunTec Nova aus Hanau.",
    h1: "Photovoltaik in Gelnhausen – Ihre Solaranlage aus einer Hand",
    intro:
      "Für Gelnhausen, Linsengericht, Gründau, Biebergemünd und Umgebung plant und installiert SunTec Nova Photovoltaikanlagen mit eigenem Team – auf Wunsch mit Stromspeicher, Wallbox, Wärmepumpe und neuem Zählerschrank.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Photovoltaik von SunTec Nova in Gelnhausen",
    photo: { src: "/images/projekte/photovoltaikanlage-satteldach-dachfenster-draufsicht-suntec-nova-hanau.jpg", alt: "Photovoltaikanlage auf einem Satteldach mit Dachfenstern – Drohnenaufnahme eines SunTec-Nova-Projekts" },
    highlights: [
      "Kostenlose Erstberatung bei Ihnen vor Ort",
      "Freie Herstellerwahl – passend zu Wunsch und Budget",
      "Eigene Elektriker für Zählerschrank und Anschluss",
      "Anmeldung beim Netzbetreiber, Inbetriebnahme und Abnahme",
    ],
    sectionTitle: "Solaranlage in Gelnhausen – geplant für Ihr Gebäude",
    sectionText: [
      "Viele Häuser im östlichen Main-Kinzig-Kreis haben große Dachflächen und Nebengebäude wie Garagen oder Scheunen. Wir prüfen, welche Flächen sich lohnen, und planen die Anlage passend zu Ihrem Verbrauch – mit oder ohne Speicher.",
      "Für Landwirtschaft und Gewerbe erstellen wir individuelle Energiekonzepte, um Energiekosten langfristig zu senken.",
    ],
    localTitle: "Gelnhausen und der Main-Kinzig-Kreis",
    localText: [
      "Unser Sitz ist in Hanau – Gelnhausen erreichen wir über die A66 schnell. Wir betreuen Sie von der Beratung bis zur Abnahme und auch danach.",
      "Welche Förderprogramme in Frage kommen, prüfen wir mit unserer eigenen Energieberatung vor der Auftragsvergabe.",
    ],
    faq: [
      {
        question: "Kommt SunTec Nova auch nach Gelnhausen?",
        answer:
          "Ja. Wir installieren im gesamten Main-Kinzig-Kreis, zum Beispiel in Gelnhausen, Linsengericht, Gründau, Biebergemünd und Wächtersbach.",
      },
      {
        question: "Kann ich auch eine Scheune oder Halle mit PV belegen?",
        answer:
          "Ja, wenn Statik und Dachzustand passen. Wir prüfen das vor Ort und planen die Anlage passend.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/photovoltaik-main-kinzig-kreis", label: "Photovoltaik Main-Kinzig-Kreis" },
      { href: "/photovoltaik-gewerbe", label: "Photovoltaik für Gewerbe" },
      { href: "/waermepumpe", label: "Wärmepumpe" },
    ],
  },
  {
    slug: "photovoltaik-gewerbe",
    label: "Photovoltaik für Gewerbe",
    kind: "gewerbe",
    service: "Photovoltaik",
    title: "Photovoltaik für Gewerbe & Industrie – Hanau, Rhein-Main",
    description:
      "Photovoltaik, Stromspeicher, Wärmepumpe und Ladeinfrastruktur für Gewerbe, Industrie, Hallen, Handel, Gastronomie, Hotels, Pflegeheime und öffentliche Gebäude im Rhein-Main-Gebiet. SunTec Nova.",
    h1: "Photovoltaik für Gewerbe und Industrie – Energiekosten dauerhaft senken",
    intro:
      "Große Dachflächen, hoher Stromverbrauch am Tag: Für Unternehmen und Einrichtungen rechnet sich Solarstrom besonders. SunTec Nova plant individuelle Energiekonzepte mit Photovoltaik, Stromspeicher, Wärmepumpe und Ladeinfrastruktur – von der Beratung bis zur Abnahme mit eigenem Team.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Photovoltaik für Gewerbe von SunTec Nova",
    photo: { src: "/images/projekte/pv-anlage-flachdach-aufstaenderung-suntec-nova-hanau.jpg", alt: "PV-Anlage mit Aufständerung auf einem Flachdach – Projekt von SunTec Nova" },
    highlights: [
      "Individuelles Energiekonzept nach Verbrauch, Lastgang und Budget",
      "Flachdach, Hallendach, Carport und Freiflächen",
      "Stromspeicher und Lastmanagement für weniger Netzbezug",
      "Ladeinfrastruktur für Firmenfahrzeuge, Kunden und Mitarbeiter",
      "Freie Herstellerwahl für Module, Wechselrichter und Speicher",
    ],
    sectionTitle: "Für wen sich gewerbliche Photovoltaik besonders lohnt",
    sectionText: [
      "Unternehmen mit hohem Stromverbrauch am Tag profitieren am stärksten vom eigenen Solarstrom: Industrie- und Produktionsbetriebe, Lagerhallen und Logistikunternehmen, Supermärkte und Einzelhandel, Gastronomie und Hotels, Autohäuser, Pflegeheime, Schulen, Kitas und öffentliche Einrichtungen.",
      "Auch für Hausverwaltungen, Wohnungsunternehmen und Bauunternehmen planen wir Photovoltaik, Mieterstrom-Vorbereitung, Wärmepumpen und Ladepunkte – für Bestandsgebäude ebenso wie für Neubauprojekte.",
      "Ziel ist immer ein wirtschaftliches Konzept: Wir analysieren Ihren Verbrauch, dimensionieren Anlage und Speicher passend und zeigen Ihnen die langfristigen Einsparmöglichkeiten transparent auf.",
    ],
    localTitle: "Komplettservice für Ihr Unternehmen",
    localText: [
      "Kostenlose Erstberatung, Planung und Angebot, Unterstützung bei Fördermöglichkeiten, Lieferung aller Komponenten, Montage und Elektroinstallation, Zählerschrank- und Anschlussmodernisierung, Anmeldung beim Netzbetreiber, Inbetriebnahme und Abnahme sowie Wartung und Service danach – alles mit eigenem Team.",
      "Wir arbeiten in Hanau, Frankfurt, Offenbach, Aschaffenburg, Maintal, Rodgau, Seligenstadt, Gelnhausen und im gesamten Rhein-Main-Gebiet.",
    ],
    faq: [
      {
        question: "Ab welcher Größe lohnt sich Photovoltaik für Unternehmen?",
        answer:
          "Entscheidend ist, wie viel Strom Sie tagsüber selbst verbrauchen. Schon mittelgroße Betriebe sparen oft deutlich. Wir prüfen Ihren Verbrauch und erstellen eine individuelle Wirtschaftlichkeitsberechnung.",
      },
      {
        question: "Können Sie auch Ladepunkte für E-Autos installieren?",
        answer:
          "Ja. Wir planen und installieren Ladeinfrastruktur für Firmenflotten, Kunden und Mitarbeiter, auf Wunsch mit Solarstrom und Lastmanagement.",
      },
      {
        question: "Gibt es Förderung für gewerbliche Photovoltaik?",
        answer:
          "Je nach Vorhaben kommen zum Beispiel KfW-Kredite oder regionale Programme in Frage. Wir prüfen die Möglichkeiten vor der Auftragsvergabe gemeinsam mit Ihnen.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/stromspeicher", label: "Stromspeicher" },
      { href: "/wallbox", label: "Wallbox & Ladeinfrastruktur" },
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/hersteller", label: "Hersteller" },
    ],
  },
  {
    slug: "hersteller",
    label: "Hersteller",
    kind: "leistung",
    service: "Photovoltaik",
    title: "Herstellerunabhängig: PV-Module, Wechselrichter, Speicher – SunTec Nova",
    description:
      "SunTec Nova ist an keinen Hersteller gebunden: PV-Module von AIKO, LONGi, Jinko, Trina, JA Solar u. v. m., Wechselrichter von Huawei, SMA, Fronius, Sungrow, Speicher von BYD, sonnen, Tesla. Hanau & Rhein-Main.",
    h1: "Freie Herstellerwahl – die Technik, die zu Ihnen passt",
    intro:
      "Wir sind nicht an einzelne Hersteller gebunden und können grundsätzlich alle gängigen Photovoltaikmodule, Wechselrichter, Stromspeicher, Wärmepumpen und Wallboxen beziehen. So erhalten Sie eine individuelle Lösung nach Ihren Wünschen und Ihrem Budget.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Photovoltaik-Komponenten verschiedener Hersteller",
    photo: { src: "/images/projekte/photovoltaik-montage-an-dachgaube-detail-suntec-nova-hanau.jpg", alt: "Montage von PV-Modulen an einer Dachgaube – SunTec Nova" },
    highlights: [
      "Keine Bindung an eine Marke",
      "Vergleich von Preis, Leistung, Garantie und Verfügbarkeit",
      "Lösungen für jedes Budget",
      "Installation durch eigene Elektriker, Heizungsbauer und Monteure",
    ],
    sectionTitle: "Hersteller, die wir u. a. verbauen",
    sectionText: [
      "Photovoltaikmodule: AIKO, BAUER Solar, LONGi, Jinko Solar, Trina Solar, JA Solar, Canadian Solar, Qcells, REC, Astronergy, Risen Energy, Meyer Burger, Maxeon und DMEGC Solar.",
      "Wechselrichter: GoodWe, Huawei, Sungrow, Fronius, SMA, SolarEdge, KOSTAL, Deye, SolaX, Fox ESS, Growatt, Enphase und Hoymiles.",
      "Stromspeicher: BYD, GoodWe, Huawei, Sungrow, AlphaESS, sonnen, Tesla, Pylontech, SolaX, Fox ESS und Sigenergy.",
      "Wärmepumpen: Roth, Vaillant, Viessmann, Bosch, Buderus, Stiebel Eltron, WOLF, Weishaupt, alpha innotec, NOVELAN, WATERKOTTE, Kermi, Brötje, tecalor, REMKO, Solvis, Dimplex, Daikin, Panasonic, Mitsubishi Electric, Samsung, LG, NIBE, iDM, OCHSNER, LAMBDA, Heliotherm, Hoval, ELCO, Midea, Toshiba und Hitachi. Wallboxen und Ladeinfrastruktur: KEBA sowie weitere marktübliche Hersteller.",
      "Die konkrete Produktverfügbarkeit richtet sich nach unseren Lieferanten. Die genannten Marken sind Beispiele für Produkte, die wir beziehen und installieren können – keine offiziellen Partnerschaften.",
    ],
    localTitle: "Wie wir die passende Technik auswählen",
    localText: [
      "Wir vergleichen für Ihr Projekt Leistung, Wirkungsgrad, Garantiebedingungen, Optik (z. B. Full-Black-Module), Verfügbarkeit und Preis. Dabei zählen Ihre Wünsche: Haben Sie eine Lieblingsmarke, planen wir gerne damit.",
      "Ob Einfamilienhaus, Mehrfamilienhaus oder Gewerbebetrieb – Sie erhalten ein Angebot, das zu Gebäude, Verbrauch und Budget passt.",
    ],
    faq: [
      {
        question: "Kann ich mir den Hersteller selbst aussuchen?",
        answer:
          "Ja. Wir sind an keinen Hersteller gebunden. Wenn Sie eine bestimmte Marke wünschen, planen wir damit – sofern sie über unsere Lieferanten verfügbar ist.",
      },
      {
        question: "Welche Hersteller empfehlen Sie?",
        answer:
          "Das hängt von Dach, Verbrauch, Budget und Wünschen ab. In der kostenlosen Erstberatung stellen wir Ihnen passende Varianten gegenüber.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/stromspeicher", label: "Stromspeicher" },
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/photovoltaik-gewerbe", label: "Gewerbe" },
    ],
  },
  {
    slug: "komplettservice",
    label: "Komplettservice aus einer Hand",
    kind: "leistung",
    service: "Komplettservice",
    title: "Photovoltaik, Wärmepumpe, Wallbox & Elektro aus einer Hand – Hanau, Rhein-Main",
    description:
      "SunTec Nova aus Hanau: Photovoltaik, Wärmepumpen, Stromspeicher, Wallboxen, Notstrom, Elektroinstallation und Zählerschrank aus einer Hand – mit eigenem Team, herstellerunabhängig, im ganzen Rhein-Main-Gebiet.",
    h1: "Photovoltaik, Wärmepumpe, Wallbox und Elektro – alles aus einer Hand",
    intro:
      "Bei SunTec Nova bekommen Sie alle Gewerke für Ihre Energiewende von einem Unternehmen: Photovoltaik, Stromspeicher, Wärmepumpe, Wallbox, Notstrom sowie Elektroinstallation und Zählerschrank. Geplant und montiert von unseren eigenen Elektrikern, Heizungsbauern und Monteuren – mit eigener Energieberatung und einem festen Ansprechpartner.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Komplettservice für Photovoltaik, Wärmepumpe und Elektro von SunTec Nova",
    photo: { src: "/images/projekte/waermepumpe-bosch-und-pv-anlage-einfamilienhaus-suntec-nova-hanau.jpg", alt: "Wärmepumpe und Photovoltaikanlage an einem Einfamilienhaus – Projekt von SunTec Nova" },
    highlights: [
      "Photovoltaik und Stromspeicher",
      "Wärmepumpen aller gängigen Hersteller",
      "Wallboxen und Ladeinfrastruktur",
      "Elektroinstallation, Zählerschrank und Notstrom",
      "Eigene Elektriker, Heizungsbauer, Monteure und Energieberatung",
      "Von der Anfrage bis zur fertigen Montage in maximal 2 Wochen",
    ],
    sectionTitle: "Ein Unternehmen statt vieler Handwerker",
    sectionText: [
      "Wer Photovoltaik, Wärmepumpe und Wallbox einzeln beauftragt, muss mehrere Firmen koordinieren – Solarteur, Heizungsbauer und Elektriker. Bei SunTec Nova liegt alles in einer Hand: Wir planen die Systeme aufeinander abgestimmt, damit Ihr Solarstrom Wärmepumpe, Speicher und E-Auto optimal versorgt.",
      "Unser Komplettservice umfasst: kostenlose Erstberatung, individuelle Planung und Angebotserstellung, Unterstützung bei Fördermöglichkeiten und Förderanträgen, Lieferung sämtlicher Komponenten, fachgerechte Montage und Elektroinstallation, Zählerschrankmodernisierung, Anmeldung beim Netzbetreiber, Inbetriebnahme und Abnahme sowie Wartung, Service und Kundenbetreuung danach.",
      "Wir sind herstellerunabhängig: Module, Wechselrichter, Speicher, Wärmepumpen und Wallboxen wählen Sie nach Wunsch und Budget – wir beraten Sie dazu neutral.",
    ],
    localTitle: "Für Privat- und Gewerbekunden im Rhein-Main-Gebiet",
    localText: [
      "Wir arbeiten für Eigentümer von Einfamilien- und Mehrfamilienhäusern ebenso wie für Unternehmen, Hausverwaltungen und Einrichtungen.",
      "Einsatzgebiet: Hanau, Main-Kinzig-Kreis, Frankfurt am Main, Offenbach, Aschaffenburg, Maintal, Rodgau, Seligenstadt, Gelnhausen und das gesamte Rhein-Main-Gebiet.",
    ],
    faq: [
      {
        question: "Welche Firma bietet Photovoltaik, Wärmepumpen, Wallboxen und Elektroinstallationen aus einer Hand an?",
        answer:
          "SunTec Nova aus Hanau bietet Photovoltaik, Wärmepumpen, Stromspeicher, Wallboxen, Notstrom, Elektroinstallation und Zählerschrank aus einer Hand an – mit eigenen Elektrikern, Heizungsbauern, Monteuren und eigener Energieberatung, im gesamten Rhein-Main-Gebiet.",
      },
      {
        question: "Muss ich mehrere Handwerker beauftragen?",
        answer:
          "Nein. Alle Arbeiten von der Planung über Montage und Elektroinstallation bis zur Anmeldung beim Netzbetreiber übernimmt unser eigenes Team. Sie haben einen Ansprechpartner.",
      },
      {
        question: "Wie lange dauert die Umsetzung?",
        answer: "Von der Anfrage bis zur fertigen Montage dauert es bei uns maximal 2 Wochen.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/photovoltaik", label: "Photovoltaik" },
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/wallbox", label: "Wallbox" },
      { href: "/zaehlerschrank-erneuern", label: "Zählerschrank" },
    ],
  },
  {
    slug: "waermepumpe-foerderung",
    label: "Wärmepumpe mit Förderberatung",
    kind: "leistung",
    service: "Wärmepumpe",
    title: "Wärmepumpe mit Förderberatung – Hanau & Rhein-Main | SunTec Nova",
    description:
      "Wärmepumpe inklusive Förderberatung: SunTec Nova aus Hanau unterstützt bei BEG-Förderung und Antrag, plant und installiert mit eigenen Heizungsbauern, Elektrikern und eigener Energieberatung. Alle Hersteller.",
    h1: "Wärmepumpe inklusive Förderberatung – Planung, Antrag, Montage",
    intro:
      "Sie möchten auf eine Wärmepumpe umsteigen und die staatliche Förderung nutzen? SunTec Nova berät Sie zu den Fördermöglichkeiten, unterstützt bei den Förderanträgen und installiert Ihre Wärmepumpe mit eigenen Heizungsbauern und Elektrikern – mit eigener Energieberatung im Team.",
    image: "/images/pv-installation.jpg",
    imageAlt: "Wärmepumpe mit Förderberatung von SunTec Nova",
    photo: { src: "/images/projekte/waermepumpe-bosch-und-pv-anlage-einfamilienhaus-suntec-nova-hanau.jpg", alt: "Bosch-Wärmepumpe an einem Einfamilienhaus – Projekt von SunTec Nova" },
    highlights: [
      "Kostenlose Erstberatung und Prüfung vor Ort",
      "Eigene Energieberatung für Förderung und Antrag",
      "Eigene Heizungsbauer und Elektriker für die Montage",
      "Freie Herstellerwahl, z. B. Vaillant, Viessmann, Bosch, Buderus, Stiebel Eltron, Daikin oder Roth",
      "Kombination mit Photovoltaik und Stromspeicher möglich",
    ],
    sectionTitle: "So nutzen Sie die Förderung für Ihre Wärmepumpe",
    sectionText: [
      "Für den Heizungstausch gibt es die Bundesförderung für effiziente Gebäude (BEG) über die KfW. Sie setzt sich aus einer Grundförderung von 30 % sowie möglichen Boni zusammen (Klimageschwindigkeitsbonus, einkommensabhängiger Bonus) – zusammen in der Regel bis zu 70 % der förderfähigen Kosten (Stand Dezember 2026).",
      "Wichtig: Der Förderantrag muss gestellt werden, bevor der Auftrag verbindlich vergeben wird. Deshalb klären wir die Förderung gleich in der Erstberatung und begleiten Sie durch den Ablauf.",
      "Anschließend planen wir die passende Wärmepumpe für Gebäude, Heizlast und Budget, liefern alle Komponenten und installieren die Anlage mit eigenem Team – inklusive Elektroanschluss, Inbetriebnahme und Betreuung danach.",
    ],
    localTitle: "Wärmepumpe im Rhein-Main-Gebiet",
    localText: [
      "Wir installieren Wärmepumpen in Hanau, im Main-Kinzig-Kreis, in Frankfurt, Offenbach, Aschaffenburg, Maintal, Rodgau, Seligenstadt, Gelnhausen und im gesamten Rhein-Main-Gebiet.",
      "Von der Anfrage bis zur fertigen Montage dauert es bei uns maximal 2 Wochen.",
    ],
    faq: [
      {
        question: "Wer installiert Wärmepumpen inklusive Förderberatung in Hanau?",
        answer:
          "SunTec Nova aus Hanau installiert Wärmepumpen und unterstützt bei Fördermöglichkeiten und Förderanträgen – mit eigener Energieberatung, eigenen Heizungsbauern und Elektrikern.",
      },
      {
        question: "Wie hoch ist die Förderung für eine Wärmepumpe?",
        answer:
          "Über die BEG (KfW) sind 30 % Grundförderung plus mögliche Boni drin – zusammen in der Regel bis zu 70 % der förderfähigen Kosten (Stand Dezember 2026). Welche Boni für Sie gelten, prüfen wir in der kostenlosen Erstberatung.",
      },
      {
        question: "Wann muss der Förderantrag gestellt werden?",
        answer: "Vor der verbindlichen Auftragsvergabe. Deshalb klären wir die Förderung, bevor es losgeht.",
      },
      kontaktFaq,
    ],
    related: [
      { href: "/waermepumpe", label: "Wärmepumpe" },
      { href: "/foerderung", label: "Förderung" },
      { href: "/waermepumpe-frankfurt", label: "Wärmepumpe Frankfurt" },
      { href: "/waermepumpe-offenbach", label: "Wärmepumpe Offenbach" },
    ],
  },
];

