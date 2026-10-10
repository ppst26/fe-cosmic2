import type { MetadataRoute } from "next";

/**
 * Web App Manifest — ให้มือถือติดตั้ง CMB Neptune เป็นแอป (Add to Home Screen)
 * ไอคอนอยู่ที่ public/pwa · ใช้คู่กับ service worker ใน app/sw.ts
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CMB Neptune",
    short_name: "CMB Neptune",
    description: "CMB Neptune Theme เดิมพันออนไลน์",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0a0b",
    theme_color: "#0a0a0b",
    icons: [
      {
        src: "/pwa/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
