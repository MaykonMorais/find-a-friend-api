import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "src/server.ts",
  minify: true,
  format: "esm",
});
