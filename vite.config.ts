import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    rollupOptions: {
      output: {
        // Split big dependencies into separate, long-cacheable chunks so the
        // main bundle stays small and the browser can download them in parallel.
        manualChunks: {
          three: ["three", "three-stdlib"],
          gsap: ["gsap", "@gsap/react"],
          react: ["react", "react-dom"],
        },
      },
    },
  },
});
