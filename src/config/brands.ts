// Verfügbare Marken (keine offiziellen Kooperationspartnerschaften).
// Logo nur, wo eine echte Logo-Datei vorliegt – sonst Markenname als Text.
export type Brand = { name: string; logo?: string };
export type BrandGroup = { title: string; brands: Brand[] };

const L = "/images/partners/";
export const brandGroups: BrandGroup[] = [
  {
    title: "Photovoltaikmodule",
    brands: [
      { name: "AIKO", logo: L + "aiko.png" },
      { name: "BAUER Solar" },
      { name: "LONGi" },
      { name: "Jinko Solar" },
      { name: "Trina Solar", logo: L + "trina.png" },
      { name: "JA Solar" },
      { name: "Canadian Solar" },
      { name: "Qcells" },
      { name: "REC" },
      { name: "Astronergy" },
      { name: "Risen Energy" },
      { name: "Meyer Burger" },
      { name: "Maxeon" },
      { name: "DMEGC Solar" },
    ],
  },
  {
    title: "Wechselrichter",
    brands: [
      { name: "GoodWe" },
      { name: "Huawei", logo: L + "huawei.png" },
      { name: "Sungrow" },
      { name: "Fronius" },
      { name: "SMA" },
      { name: "SolarEdge" },
      { name: "KOSTAL" },
      { name: "Deye" },
      { name: "SolaX" },
      { name: "Fox ESS" },
      { name: "Growatt" },
      { name: "Enphase" },
      { name: "Hoymiles" },
    ],
  },
  {
    title: "Stromspeicher",
    brands: [
      { name: "BYD" },
      { name: "GoodWe" },
      { name: "Huawei", logo: L + "huawei.png" },
      { name: "Sungrow" },
      { name: "AlphaESS", logo: L + "alphaess.webp" },
      { name: "sonnen" },
      { name: "Tesla" },
      { name: "Pylontech" },
      { name: "SolaX" },
      { name: "Fox ESS" },
      { name: "Sigenergy" },
    ],
  },
  {
    title: "Wärmepumpen",
    brands: [{ name: "Bosch", logo: L + "bosch.png" }, { name: "Roth" }],
  },
  {
    title: "Wallboxen & Ladeinfrastruktur",
    brands: [{ name: "KEBA" }, { name: "Fronius" }, { name: "weitere marktübliche Hersteller" }],
  },
];
