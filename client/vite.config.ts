import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import prerender from "./prerender";

// During local dev, proxy /api to the Express server on :3000
// prerender(): after build, writes one SEO-ready HTML file per page + sitemap.xml + robots.txt
export default defineConfig({
  plugins: [react(), prerender()],
  server: {
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
