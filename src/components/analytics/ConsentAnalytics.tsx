"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Google Analytics 4 – wird erst NACH ausdrücklicher Einwilligung geladen.
const GA_ID = "G-28NXT2YR2S";
const STORAGE_KEY = "suntec-cookie-consent"; // "granted" | "denied"

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

function loadAnalytics() {
  if (typeof window === "undefined" || document.getElementById("ga4-script")) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.id = "ga4-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function removeAnalyticsCookies() {
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      const host = location.hostname.replace(/^www\./, "");
      for (const domain of [host, `.${host}`, location.hostname]) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
      }
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
}

/** Ereignis an GA4 senden – nur wenn eingewilligt wurde. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && window.gtag) window.gtag("event", name, params);
}

export default function ConsentAnalytics() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (stored === "granted") loadAnalytics();
    else if (stored !== "denied") queueMicrotask(() => setOpen(true));

    // Anrufe und WhatsApp-Klicks als Ereignis zählen
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.("a") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href === "#cookie-einstellungen") {
        e.preventDefault();
        queueMicrotask(() => setOpen(true));
        return;
      }
      if (href.startsWith("tel:")) trackEvent("phone_click", { link_url: href, page: location.pathname });
      else if (href.includes("wa.me")) trackEvent("whatsapp_click", { page: location.pathname });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const decide = (granted: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied");
    } catch {}
    setOpen(false);
    if (granted) loadAnalytics();
    else {
      if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
      removeAnalyticsCookies();
    }
  };

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie-Einstellungen"
      className="fixed inset-x-3 bottom-20 lg:bottom-4 z-50 mx-auto max-w-xl rounded-2xl bg-white p-5 shadow-2xl border border-slate-200"
    >
      <p className="text-sm font-semibold text-[#071428] mb-2">Ihre Privatsphäre</p>
      <p className="text-sm text-slate-600 mb-4">
        Wir möchten mit Google Analytics anonym messen, wie unsere Website genutzt wird, um sie zu verbessern. Dafür
        setzen wir Cookies nur mit Ihrer Einwilligung. Sie können Ihre Entscheidung jederzeit über „Cookie-Einstellungen“
        im Seitenfuß ändern. Mehr in der{" "}
        <Link href="/datenschutz" className="underline">
          Datenschutzerklärung
        </Link>
        .
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          type="button"
          onClick={() => decide(false)}
          className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#071428] hover:bg-slate-50"
        >
          Nur notwendige
        </button>
        <button
          type="button"
          onClick={() => decide(true)}
          className="flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#071428] hover:bg-slate-50 border border-slate-300"
        >
          Statistik erlauben
        </button>
      </div>
    </div>
  );
}
