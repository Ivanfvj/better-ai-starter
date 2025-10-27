import baseConfig from "@ai-starter/eslint-config/base";
import nextjsConfig from "@ai-starter/eslint-config/nextjs";
import reactConfig from "@ai-starter/eslint-config/react";

/** @type {import('typescript-eslint').Config} */
export default [
  {
    ignores: [".next/**", "next-env.d.ts"],
  },
  ...baseConfig,
  ...reactConfig,
  ...nextjsConfig,
  {
    rules: {
      "@typescript-eslint/no-throw-literal": "off",
      "@typescript-eslint/only-throw-error": "off",
    },
  },
];
