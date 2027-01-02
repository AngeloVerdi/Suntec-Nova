/**
 * Automatische Bestätigung an den Kunden nach dem Absenden des Formulars.
 * Aufruf erst, NACHDEM die interne Anfrage-Mail an info@suntec-nova.de erfolgreich war.
 * Braucht: eine bei Resend bestätigte Domain (suntec-nova.de) und RESEND_API_KEY.
 */
const ABSENDER = "SunTec Nova Team <info@suntec-nova.de>";

const THEMEN: Record<string, string> = {
  photovoltaik: "einer Photovoltaikanlage",
  waermepumpe: "einer Wärmepumpe",
  kombination: "Photovoltaik und Wärmepumpe",
  speicher: "einem Batteriespeicher",
  wartung: "Wartung und Reinigung",
  beratung: "einer Energieberatung",
};

// Nur kurze, echte Namen übernehmen, damit niemand Werbung oder Links über unser Formular verschickt.
export function sichererName(roh: unknown): string {
  const n = String(roh ?? "").replace(/\s+/g, " ").trim();
  return n.length <= 60 && /^[\p{L}][\p{L}\p{M} .'’-]*$/u.test(n) && !/www\.|\.\p{L}{2,}/iu.test(n) ? n : "";
}

export function gueltigeEmail(roh: unknown): string {
  const e = String(roh ?? "").trim();
  return e.length <= 254 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(e) ? e : "";
}

// Mindestens 6 Ziffern, sonst gilt die Telefonnummer als nicht angegeben
export function hatTelefon(roh: unknown): boolean {
  return (String(roh ?? "").match(/\d/g) ?? []).length >= 6;
}

export function bestaetigung(data: { name?: unknown; phone?: unknown; interest?: unknown }) {
  const name = sichererName(data.name);
  const key = String(data.interest ?? "");
  const thema = Object.hasOwn(THEMEN, key) ? THEMEN[key] : "";
  const anrede = name ? `Guten Tag ${name.replace("'", "&#39;")},` : "Guten Tag,";
  const dank = thema
    ? `vielen Dank für Ihre Anfrage zu ${thema}. Ihre Nachricht ist bei uns angekommen.`
    : "vielen Dank für Ihre Anfrage. Ihre Nachricht ist bei uns angekommen.";
  const schritte = [
    "Wir sehen uns Ihre Angaben an.",
    "Wir melden uns innerhalb von 1–2 Werktagen persönlich bei Ihnen.",
    "Danach bekommen Sie Ihr kostenloses, unverbindliches Angebot.",
  ];
  // Nur bei Solar- und Heizungsthemen nach Fotos fragen (nicht beim GreenTech-Formular)
  const tipp = !thema ? "" : "Haben Sie Fotos vom Dach, vom Zählerschrank oder von der Heizung? Antworten Sie einfach auf diese E-Mail und hängen Sie die Bilder an. Dann geht es schneller.";
  const nummerTitel = hatTelefon(data.phone) ? "" : "Wie können wir Sie telefonisch erreichen?";
  const nummerText = "In Ihrer Anfrage fehlt noch eine Telefonnummer. Antworten Sie einfach kurz auf diese E-Mail mit Ihrer Nummer und der Uhrzeit, die Ihnen am besten passt. Dann rufen wir Sie an.";
  const subject = "Ihre Anfrage bei SunTec Nova ist angekommen";
  const fuss = ["SunTec Nova GmbH", "Im Schloßhof 5, 63450 Hanau", "Geschäftsführer: Ivan Angelov Iliev", "Amtsgericht Hanau, HRB 99910", "USt-IdNr. DE368162960"];

  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${subject}</title></head>
<body style="margin:0;background:#eef1f5;font-family:Arial,Helvetica,sans-serif;color:#1b2a41;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;">
<tr><td style="background:#071428;padding:22px 28px;color:#ffffff;font-size:22px;font-weight:bold;">SunTec <span style="color:#f5a800;">Nova</span></td></tr>
<tr><td style="padding:28px;font-size:16px;line-height:1.55;">
<p style="margin:0 0 14px;">${anrede}</p>
<p style="margin:0 0 20px;">${dank}</p>
${nummerTitel ? `<div style="margin:0 0 22px;padding:16px 18px;background:#fff4d6;"><p style="margin:0 0 6px;font-weight:bold;">${nummerTitel}</p><p style="margin:0;">${nummerText}</p></div>` : ""}<p style="margin:0 0 8px;font-weight:bold;">So geht es weiter</p>
<ol style="margin:0 0 20px;padding-left:22px;">${schritte.map((s) => `<li style="margin-bottom:6px;">${s}</li>`).join("")}</ol>
${tipp ? `<p style="margin:0 0 20px;">${tipp}</p>` : ""}
<p style="margin:0 0 20px;">Ist es eilig? Rufen Sie uns an, Montag bis Freitag von 9 bis 17 Uhr:<br><a href="tel:+4915206066696" style="color:#071428;font-weight:bold;font-size:18px;">0152 06066696</a></p>
<p style="margin:0;">Freundliche Grüße<br>Ihr SunTec Nova Team</p>
</td></tr>
<tr><td style="padding:18px 28px;background:#f6f8fa;font-size:12px;line-height:1.6;color:#55627a;">${fuss.join("<br>")}<br><a href="https://www.suntec-nova.de" style="color:#55627a;">www.suntec-nova.de</a><br><br>Diese E-Mail wurde automatisch gesendet, weil unser Formular mit dieser Adresse abgeschickt wurde. Waren Sie das nicht? Dann können Sie die E-Mail ignorieren.</td></tr>
</table></td></tr></table></body></html>`;

  const text = [name ? `Guten Tag ${name},` : "Guten Tag,", "", dank, "", ...(nummerTitel ? [nummerTitel, nummerText, ""] : []), "So geht es weiter:", ...schritte.map((s, i) => `${i + 1}. ${s}`), "", ...(tipp ? [tipp, ""] : []), "Ist es eilig? Rufen Sie uns an, Montag bis Freitag von 9 bis 17 Uhr: 0152 06066696", "", "Freundliche Grüße", "Ihr SunTec Nova Team", "", "--", ...fuss, "www.suntec-nova.de", "", "Diese E-Mail wurde automatisch gesendet, weil unser Formular mit dieser Adresse abgeschickt wurde. Waren Sie das nicht? Dann können Sie die E-Mail ignorieren."].join("\n");
  return { subject, html, text };
}

/** Wirft nie einen Fehler: Die Anfrage des Kunden ist da schon bei uns angekommen. */
export async function sendeKundenbestaetigung(data: { name?: unknown; email?: unknown; phone?: unknown; interest?: unknown }): Promise<boolean> {
  const an = gueltigeEmail(data.email);
  if (!an) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
      body: JSON.stringify({ from: ABSENDER, to: [an], reply_to: "info@suntec-nova.de", ...bestaetigung(data) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Kundenbestätigung nicht gesendet, Status", res.status);
    return res.ok;
  } catch (err) {
    console.error("Kundenbestätigung nicht gesendet:", err instanceof Error ? err.name : "Fehler");
    return false;
  }
}
