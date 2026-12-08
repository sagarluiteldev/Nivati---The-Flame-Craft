import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nivati — The Flame Craft",
    short_name: "Nivati",
    description: "Handcrafted natural soy wax candles, artisanal scents, and mindful crafting supplies.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2a3e2c",
    icons: [
      {
        src: "/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
