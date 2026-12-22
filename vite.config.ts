import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  build: {
    rollupOptions: {
      input: { popup: "popup.html", offscreen: "offscreen.html", background: "src/audio/background.ts" },
      output: { entryFileNames: "[name].js" },
    },
  },
});
