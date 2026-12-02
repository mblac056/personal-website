import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import path from "path";
import svgr from "vite-plugin-svgr";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    reactRouter(),
    svgr({
      svgrOptions: {
        ref: true,
        svgo: true,
        titleProp: true,
        icon: true,
      },
      include: "**/*.svg",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve("src"),
      "@widgets": path.resolve("src/widgets"),
      "@features": path.resolve("src/features"),
      "@entities": path.resolve("src/entities"),
    },
  },
  ssr: {
    // This package imports its own CSS file, which Node can't load during
    // pre-rendering, so let Vite bundle it.
    noExternal: ["multi-range-slider-react"],
  },
  build: {
    target: "es2020",
  },
});
