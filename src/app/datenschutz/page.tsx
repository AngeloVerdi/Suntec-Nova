import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: `Datenschutzerklärung von ${siteConfig.companyName}.`,
  robots: { index: false, follow: false },
};

export default function DatenschutzPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-700 transition-colors">Startseite</Link>
          <span>/</span>
          <span>Datenschutz</span>
        </div>
        <h1 className="text-3xl font-bold text-[#071428] mb-10">Datenschutzerklärung</h1>

        <div className="space-y-8">
          {[
            {
              title: "1. Verantwortlicher",
              content: `Verantwortlich für die Datenverarbeitung auf dieser Website ist:\n\n${siteConfig.companyName}\n${siteConfig.street}\n${siteConfig.postalCode} ${siteConfig.city}\n\nTelefon: ${siteConfig.phoneDisplay}\nE-Mail: ${siteConfig.email}`,
            },
            {
              title: "2. Datenerfassung auf dieser Website",
              content:
                "Wenn Sie uns per Kontaktformular oder E-Mail kontaktieren, werden die von Ihnen angegebenen Daten (Name, E-Mail-Adresse, Telefonnummer, Nachricht) bei uns gespeichert, um Ihre Anfrage zu bearbeiten und Rückfragen stellen zu können.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) oder Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).",
            },
            {
              title: "3. Hosting",
              content:
                "Diese Website wird gehostet bei Vercel Inc., 340 Pine Street, Suite 701, San Francisco, CA 94104, USA. Beim Besuch der Website werden automatisch Server-Logfiles erfasst (IP-Adresse, Browsertyp, Betriebssystem, Datum und Uhrzeit des Zugriffs). Diese Daten werden ausschließlich zur technischen Bereitstellung der Website verarbeitet. Die Server werden im Rechenzentrum Frankfurt (EU) betrieben. Vercel Inc. ist unter dem EU-U.S. Data Privacy Framework zertifiziert. Weitere Informationen: https://vercel.com/legal/privacy-policy",
            },
            {
              title: "3a. E-Mail-Versand (Kontaktformulare)",
              content:
                "Die über die Kontaktformulare auf dieser Website übermittelten Daten (Name, E-Mail-Adresse, Telefonnummer, Nachricht) werden zum Versand der Benachrichtigungs-E-Mail an uns und einer automatischen Eingangsbestätigung an die von Ihnen angegebene E-Mail-Adresse über den Dienst Resend (Resend Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA) verarbeitet. Dies gilt für das Kontaktformular unter suntec-nova.de/kontakt sowie das Formular des Bereichs GreenTech Recycling unter suntec-nova.de/greentech/kontakt. Resend ist als Auftragsverarbeiter gemäß Art. 28 DSGVO vertraglich gebunden. Die Daten werden ausschließlich zur Weiterleitung und Bestätigung der Anfrage genutzt und nicht dauerhaft bei Resend gespeichert. Weitere Informationen: https://resend.com/legal/privacy-policy",
            },
            {
              title: "4. Cookies und Einwilligung",
              content:
                "Technisch notwendige Speicherungen (z. B. Ihre Cookie-Auswahl im lokalen Speicher Ihres Browsers) erfolgen auf Grundlage von § 25 Abs. 2 TDDDG. Analyse-Cookies setzen wir nur, wenn Sie über das Einwilligungsfenster ausdrücklich zustimmen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Ihre Einwilligung können Sie jederzeit mit Wirkung für die Zukunft über den Link „Cookie-Einstellungen“ im Seitenfuß widerrufen.",
            },
            {
              title: "4a. Google Analytics 4",
              content:
                "Mit Ihrer Einwilligung nutzen wir Google Analytics 4, einen Webanalysedienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google Analytics verwendet Cookies, um die Nutzung der Website auszuwerten (z. B. aufgerufene Seiten, Verweildauer, ungefährer Standort, Gerätetyp sowie Klicks auf Telefon-, WhatsApp- und E-Mail-Links und das Absenden des Kontaktformulars, ohne Inhalte der Anfrage). IP-Adressen werden von Google Analytics 4 nicht gespeichert. Google-Signale und Werbefunktionen sind deaktiviert. Eine Übermittlung in die USA ist möglich; Google ist unter dem EU-U.S. Data Privacy Framework zertifiziert. Mit Google besteht ein Vertrag zur Auftragsverarbeitung. Ereignisdaten werden nach 2 Monaten automatisch gelöscht. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Weitere Informationen: https://policies.google.com/privacy",
            },
            {
              title: "4b. Bewertungsplattformen (Google, Trustpilot)",
              content:
                "Auf unserer Website verlinken wir auf unsere Profile bei Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) und Trustpilot (Trustpilot A/S, Pilestræde 58, 5. Etage, 1112 Kopenhagen K, Dänemark). Es handelt sich grundsätzlich um einfache Links bzw. QR-Codes ohne eingebettete Inhalte: Beim bloßen Besuch unserer Website werden keine Daten an diese Anbieter übertragen und keine Cookies dieser Anbieter gesetzt. Optional können Sie per Klick auf „Trustpilot-Bewertungswidget laden“ das offizielle Trustpilot-Widget (TrustBox) aktivieren; erst dann wird ein Skript von widget.trustpilot.com geladen und dabei u. a. Ihre IP-Adresse an Trustpilot übertragen (Rechtsgrundlage: Ihre Einwilligung, Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Ihre Entscheidung wird nur lokal in Ihrem Browser gespeichert; Sie können sie durch Löschen der Website-Daten in Ihrem Browser widerrufen. Erst wenn Sie einen Link anklicken, gelangen Sie auf die Seite des jeweiligen Anbieters; dort gelten dessen Datenschutzbestimmungen und Nutzungsbedingungen. Wenn Sie eine Bewertung abgeben, ist diese öffentlich sichtbar. Die auf unserer Website genannte Google-Gesamtbewertung (Sterne und Anzahl) übernehmen wir mit Datumsangabe aus unserem Google-Unternehmensprofil. Einzelne Kundenbewertungen zeigen wir nur mit Einverständnis der jeweiligen Person. Bitten wir Sie nach Abschluss eines Projekts um eine Bewertung, nutzen wir dafür Ihre uns bereits bekannten Kontaktdaten (Art. 6 Abs. 1 lit. b bzw. f DSGVO); Sie können dem jederzeit widersprechen.",
            },
            {
              title: "5. Ihre Rechte",
              content:
                "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten. Wenden Sie sich hierfür an: " + siteConfig.email,
            },
            {
              title: "6. Beschwerderecht",
              content:
                "Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig für Hessen ist der Hessische Beauftragte für Datenschutz und Informationsfreiheit.",
            },
          ].map((section, i) => (
            <section key={i}>
              <h2 className="text-xl font-bold text-[#071428] mb-3">{section.title}</h2>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Diese Datenschutzerklärung ist ein Muster-Template. Bitte lassen
            Sie diese von einem Rechtsanwalt oder Datenschutzbeauftragten für
            Ihren konkreten Betrieb prüfen und anpassen.
          </p>
        </div>
      </div>
    </div>
  );
}
