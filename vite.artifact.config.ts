import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import tailwind from "tailwindcss";
import autoprefixer from "autoprefixer";

/**
 * Builds the claymation game as a standalone artifact bundle (see
 * scripts/build-clay-artifact.mjs). React comes from cdnjs (UMD globals,
 * reached through small shims) and three.js from jsDelivr via an import map,
 * so only the game and its UI are bundled.
 */
const shim = (f: string) => path.resolve(__dirname, "artifact/clay/shims", f);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "src") },
      { find: /^react\/jsx-runtime$/, replacement: shim("jsx-runtime.ts") },
      { find: /^react-dom\/client$/, replacement: shim("react-dom.ts") },
      { find: /^react-dom$/, replacement: shim("react-dom.ts") },
      { find: /^react$/, replacement: shim("react.ts") },
    ],
  },
  css: {
    postcss: { plugins: [tailwind({ config: path.resolve(__dirname, "artifact/clay/tailwind.config.cjs") }), autoprefixer()] },
  },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: "dist-artifact",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: { entry: path.resolve(__dirname, "artifact/clay/main.tsx"), formats: ["es"], fileName: () => "clay.js" },
    rollupOptions: {
      external: (id) => id === "three" || id.startsWith("three/examples/jsm/"),
      output: { inlineDynamicImports: true, assetFileNames: "clay.[ext]" },
    },
  },
});
