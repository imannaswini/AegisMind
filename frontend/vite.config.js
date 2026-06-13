import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom", "framer-motion"],
          "chart-vendor": ["recharts"],
          "three-core": ["three"],
          "three-fiber": ["@react-three/fiber"],
          "three-drei": ["@react-three/drei"],
          "icon-vendor": ["lucide-react"]
        }
      }
    }
  },
  server: {
    port: 5173
  }
});
