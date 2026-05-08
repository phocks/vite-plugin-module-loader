import { dirname, resolve } from "node:path";
import { defineConfig } from "vite";
import dts from "unplugin-dts/vite";

export default defineConfig({
  plugins: [dts()],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "lib/main.ts"),
      name: "VitePluginModuleLoader",
      fileName: "vite-plugin-module-loader",
    },
    rolldownOptions: {},
  },
});
