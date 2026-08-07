import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/Founders.FYI/',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Proxy /api requests to the backend
      "/api": {
        target: "http://localhost:8787",
        changeOrigin: true,
      },
    },
  },
});
