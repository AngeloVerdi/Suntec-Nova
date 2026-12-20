"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/config/reviews";

// Offizielles Trustpilot-Widget (TrustBox „Review Collector“, kostenloser Tarif).
// Datenschutz: Das Trustpilot-Skript wird erst nach Klick geladen (2-Klick-Lösung).
// Die Entscheidung wird nur im Browser des Besuchers gespeichert.
const KEY = "suntec-trustpilot-consent";

declare global {
  interface Window {
    Trustpilot?: { loadFromElement: (el: HTMLElement, force?: boolean) => void };
  }
}

export default function TrustpilotWidget() {
  const tp = reviews.trustpilot;
  const ref = useRef<HTMLDivElement>(null);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "granted") queueMicrotask(() => setAllowed(true));
    } catch {}
  }, []);

  useEffect(() => {
    if (!allowed || !ref.current) return;
    const el = ref.current;
    const init = () => window.Trustpilot?.loadFromElement(el, true);
    if (window.Trustpilot) return init();
    let s = document.getElementById("tp-bootstrap") as HTMLScriptElement | null;
    if (!s) {
      s = document.createElement("script");
      s.id = "tp-bootstrap";
      s.async = true;
      s.src = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
      document.head.appendChild(s);
    }
    s.addEventListener("load", init);
    return () => s?.removeEventListener("load", init);
  }, [allowed]);

  if (!tp.businessUnitId) return null;

  if (!allowed) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-4 text-center text-sm text-slate-600">
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.setItem(KEY, "granted");
            } catch {}
            setAllowed(true);
          }}
          className="font-semibold underline hover:text-slate-900"
        >
          Trustpilot-Bewertungswidget laden
        </button>
        <p className="mt-1 text-xs text-slate-500">
          Beim Laden werden Daten (u. a. Ihre IP-Adresse) an Trustpilot A/S übertragen. Details in der Datenschutzerklärung.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="trustpilot-widget"
      data-locale="de-DE"
      data-template-id={tp.widgetTemplateId}
      data-businessunit-id={tp.businessUnitId}
      data-style-height="52px"
      data-style-width="100%"
      data-token={tp.widgetToken || undefined}
    >
      <a href={tp.profileUrl} target="_blank" rel="noopener noreferrer">
        Trustpilot
      </a>
    </div>
  );
}
