import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
  server: {
    proxy: {
      "/ticketmaster": {
        target: "https://app.ticketmaster.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ticketmaster/, ""),
      },
    },
  },
});
