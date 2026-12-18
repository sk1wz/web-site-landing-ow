import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ольга Вагнер — модель, актриса, ведущая",
    short_name: "Ольга Вагнер",
    description: SITE.description,
    lang: "ru",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f0ea",
    theme_color: "#f3f0ea",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
