import Link from "next/link";
import { brandGroups } from "@/config/brands";

export default function BrandGroups() {
  return (
    <section className="bg-white py-14 border-t border-slate-100" aria-labelledby="marken-titel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="marken-titel" className="text-2xl md:text-3xl font-bold text-[#071428] text-center mb-3">
          Herstellerunabhängige Energielösungen mit führenden Marken
        </h2>
        <p className="text-center text-sm text-slate-600 max-w-2xl mx-auto mb-10">
          Wir sind an keinen Hersteller gebunden. Diese Marken können wir u. a. für Sie beziehen und
          installieren – passend zu Ihren Wünschen und Ihrem Budget. Verfügbarkeit je nach Lieferant;
          keine offiziellen Kooperationspartnerschaften.
        </p>
        <div className="space-y-8">
          {brandGroups.map((g) => (
            <div key={g.title}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#071428] mb-3 flex items-center gap-2">
                <span className="inline-block w-1.5 h-4 rounded-sm" style={{ background: "#f5a800" }} />
                {g.title}
              </h3>
              <ul className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
                {g.brands.map((b) => (
                  <li
                    key={g.title + b.name}
                    className="h-14 sm:h-20 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center px-2 sm:px-3"
                  >
                    {b.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={b.logo} alt={`${b.name} Logo`} loading="lazy" className="max-h-8 sm:max-h-12 max-w-full w-auto object-contain" />
                    ) : (
                      <span className="text-center text-xs sm:text-base font-semibold text-slate-800 leading-tight">{b.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-center mt-8">
          <Link href="/hersteller" className="text-sm font-semibold underline underline-offset-4" style={{ color: "#d4900a" }}>
            Mehr zur freien Herstellerwahl
          </Link>
        </p>
      </div>
    </section>
  );
}
