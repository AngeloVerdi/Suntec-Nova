import Image from "next/image";
import { Play } from "lucide-react";

// Echte Projektvideos von SunTec Nova auf Instagram (@suntecnova).
// Bewusst als Link statt eingebettetem Player: So lädt die Website keine
// Instagram-Skripte und setzt keine Cookies von Meta.
const videos = [
  {
    href: "https://www.instagram.com/reel/DGiZToHsc3z/",
    title: "Photovoltaikanlage von oben",
    text: "Drohnenflug über eine fertig montierte Photovoltaikanlage auf dem Dach (PV-Aufdachanlage) – geplant und installiert von unserem Team.",
    image: "/images/projekte/pv-anlage-dach-mit-zwei-gauben-draufsicht-suntec-nova-hanau.jpg",
    alt: "Photovoltaikanlage auf einem Satteldach von oben – Projekt von SunTec Nova",
  },
  {
    href: "https://www.instagram.com/reel/DMDL5FEscpG/",
    title: "PV-Wartung und Reinigung",
    text: "PV-Wartung und Solarreinigung: So reinigen und prüfen wir Solarmodule und das gesamte Solarsystem direkt auf dem Dach.",
    image: "/images/projekte/photovoltaikanlage-satteldach-dachfenster-draufsicht-suntec-nova-hanau.jpg",
    alt: "Photovoltaikanlage auf einem Satteldach von oben – Projekt von SunTec Nova",
  },
];

export default function InstagramVideos() {
  return (
    <section className="py-16 bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-[#071428] mb-3">Unsere Arbeit im Video</h2>
        <p className="text-slate-600 leading-relaxed mb-8">
          Echte Einblicke von unseren Baustellen: Photovoltaik, Solaranlagen, PV-Wartung und Reinigung für mehr
          Solarenergie vom eigenen Dach. Wir sind unter anderem in Hanau, Erlensee, Bruchköbel, Nidderau,
          Schöneck, Rodenbach, Mühlheim, Offenbach und Frankfurt im Einsatz. Mehr Videos auf Instagram
          unter @suntecnova.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {videos.map((v) => (
            <a
              key={v.href}
              href={v.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative w-full h-56">
                <Image src={v.image} alt={v.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-[#071428]/35 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full flex items-center justify-center bg-white/90 group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 ml-1" style={{ color: "#f5a800" }} />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-[#071428] mb-1">{v.title}</h3>
                <p className="text-sm text-slate-600">{v.text}</p>
                <span className="inline-block mt-3 text-sm font-semibold" style={{ color: "#1a6fa8" }}>
                  Video auf Instagram ansehen →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
