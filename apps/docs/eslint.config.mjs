import baseConfig, { restrictEnvAccess } from "@template/eslint-config/base";
import nextjsConfig from "@template/eslint-config/nextjs";
import reactConfig from "@template/eslint-config/react";

export default [
  {
    ignores: [".next/**", ".source/**", "dist/**", "next-env.d.ts"],
  },
  ...baseConfig,
  ...reactConfig,
  ...nextjsConfig,
  ...restrictEnvAccess,
];
