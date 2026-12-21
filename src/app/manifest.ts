import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dalini GBAGUIDI | Ingénieur Logiciel",
    short_name: "Dalini",
    description:
      "Portfolio de Dalini GBAGUIDI, ingénieur logiciel basé à Cotonou (Bénin). Web, mobile/desktop, API REST et systèmes.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFA",
    theme_color: "#1D4ED8",
    lang: "fr",
  };
}
