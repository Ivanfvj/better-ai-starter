import baseConfig, { restrictEnvAccess } from "@template/eslint-config/base";
import nextjsConfig from "@template/eslint-config/nextjs";
import reactConfig from "@template/eslint-config/react";

export default [
  {
    ignores: [".next/**", "dist/**", "next-env.d.ts"],
  },
  ...baseConfig,
  ...reactConfig,
  ...nextjsConfig,
  ...restrictEnvAccess,
  {
    rules: {
      "@typescript-eslint/no-throw-literal": "off",
      "@typescript-eslint/only-throw-error": "off",
    },
  },
];
