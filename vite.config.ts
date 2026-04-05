import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Zorvyn/",
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
  plugins: [react()],
});
