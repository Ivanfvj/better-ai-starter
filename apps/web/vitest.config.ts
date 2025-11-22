import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@better-ai-starter/web": path.resolve(__dirname, "."),
    },
  },
  test: {
    name: "web",
    environment: "node",
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
    },
  },
});
