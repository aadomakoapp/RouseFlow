import type { MetadataRoute } from "next";
import { brand } from "@content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: brand.name,
    description: brand.seoDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#FBF8F3",
    theme_color: "#52786A",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
