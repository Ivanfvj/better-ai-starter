import baseConfig from "@template/eslint-config/base";

export default [
  {
    ignores: ["dist/**", "node_modules/**"],
  },
  ...baseConfig,
];
