// Bewertungsplattformen von SunTec Nova.
// Nur echte Bewertungen. Die Google-Werte sind ein manuell übernommener Stand
// aus dem Google-Unternehmensprofil (mit Datum) – bei Änderungen hier anpassen.
// Zitate einzelner Kunden nur mit deren Einverständnis eintragen.

export const reviews = {
  google: {
    rating: 5.0,
    count: 32,
    asOf: "20.12.2026",
    profileUrl: "https://g.page/r/CULhb77Pv6_oEBM",
    writeUrl: "https://g.page/r/CULhb77Pv6_oEBM/review",
  },
  trustpilot: {
    // Auf true setzen, sobald das Trustpilot-Profil aktiviert und öffentlich ist.
    profileLive: true,
    // Aus dem Trustpilot-Business-Konto (Integrationen > TrustBox). Leer = kein Widget.
    businessUnitId: "6b27b79c7fbf01aead8c41b6",
    widgetTemplateId: "56278e9abfbbba0bdcd568bc", // Review Collector (kostenlos)
    widgetToken: "",
    profileUrl: "https://de.trustpilot.com/review/suntec-nova.de",
    writeUrl: "https://de.trustpilot.com/evaluate/suntec-nova.de",
  },
  // Freigegebene Kundenzitate (unverändert übernommen, Kunde hat zugestimmt).
  quotes: [] as { name: string; text: string; source: "Google" | "Trustpilot"; date: string }[],
};
