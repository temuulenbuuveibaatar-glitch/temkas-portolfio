import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Built straight into the portfolio, served at /emergency/
export default defineConfig({
  base: "/emergency/",
  plugins: [react()],
  build: { outDir: "../emergency", emptyOutDir: true, target: "es2022" },
});
