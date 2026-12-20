import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export default function ProcessSteps() {
  return (
    <section className="py-20 bg-[#071428]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Komplettservice aus einer Hand"
          title="Von der ersten Beratung bis zur fertigen Anlage"
          subtitle="Für Photovoltaik, Wärmepumpen, Stromspeicher, Wallboxen und Elektrotechnik: Mit eigenen Elektrikern, eigenen Heizungsbauern, eigenen Monteuren und eigener Energieberatung – Sie haben einen Ansprechpartner, wir kümmern uns um alles Weitere."
          light
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.processSteps.map((step, i) => (
            <div
              key={i}
              className="relative p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{ background: "#f5a800", color: "#071428" }}
                  aria-hidden="true"
                >
                  {Number(step.step)}
                </span>
                <h3 className="text-base font-bold text-white leading-snug">{step.title}</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
