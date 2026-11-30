import { defineConfig } from "vite";
import path from "path";

/**
 * Builds CHRONICLE as one self-contained script for the published
 * claude.ai Artifact (see scripts/build-artifact.mjs). React and ReactDOM
 * load from cdnjs as UMD globals, so JSX uses the classic runtime here.
 */
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  esbuild: {
    jsx: "transform",
    jsxFactory: "React.createElement",
    jsxFragment: "React.Fragment",
    jsxInject: `import React from "react"`,
    // escape non-ASCII so the inline script survives any page encoding
    charset: "ascii",
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist-artifact",
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    lib: {
      entry: path.resolve(__dirname, "src/game/standalone.tsx"),
      formats: ["iife"],
      name: "Chronicle",
      fileName: () => "chronicle.js",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react-dom/client"],
      output: {
        globals: { react: "React", "react-dom": "ReactDOM", "react-dom/client": "ReactDOM" },
        assetFileNames: "chronicle[extname]",
      },
    },
  },
});
