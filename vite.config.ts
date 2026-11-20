import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const nodeMajor = Number(process.versions.node.split(".")[0] ?? "0");

export default defineConfig(async () => {
  const plugins = [react()];
  // The offline service worker uses workbox, which needs Node 20+.
  if (nodeMajor >= 20) {
    const { VitePWA } = await import("vite-plugin-pwa");
    plugins.push(
      VitePWA({
        registerType: "autoUpdate",
        injectRegister: "auto",
        includeAssets: ["favicon.svg"],
        manifest: {
          name: "8 Domains",
          short_name: "8 Domains",
          description: "Free CISSP study and practice. Not affiliated with ISC2.",
          theme_color: "#0d1117",
          background_color: "#0d1117",
          display: "standalone",
          lang: "en",
          start_url: "/",
          icons: [
            {
              src: "favicon.svg",
              sizes: "any",
              type: "image/svg+xml",
              purpose: "any",
            },
          ],
        },
        workbox: {
          globPatterns: ["**/*.{js,css,html,svg,woff2}"],
        },
        devOptions: {
          enabled: false,
        },
      }),
    );
  }

  return {
    plugins,
    test: {
      environment: "node",
      include: ["src/test/**/*.test.ts"],
    },
  };
});
