import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { TECH_COUNT, YEARS_EXPERIENCE } from "./src/data/portfolio";

/** Sustituye {{YEARS_EXPERIENCE}} y {{TECH_COUNT}} en index.html (meta tags y JSON-LD) con los valores calculados. */
const portfolioStats = (): Plugin => ({
  name: "portfolio-stats",
  transformIndexHtml: (html) =>
    html
      .replace(/\{\{YEARS_EXPERIENCE\}\}/g, String(YEARS_EXPERIENCE))
      .replace(/\{\{TECH_COUNT\}\}/g, String(TECH_COUNT)),
});

export default defineConfig({
  plugins: [react(), portfolioStats()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
