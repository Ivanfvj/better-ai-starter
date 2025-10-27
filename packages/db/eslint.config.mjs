import baseConfig from "@ai-starter/eslint-config/base";

/** @type {import('typescript-eslint').Config} */
export default [
  {
    ignores: ["dist/**", "node_modules/**", "prisma/generated/**"],
  },
  ...baseConfig,
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../*", "./*"],
              message:
                "Use absolute imports with @ai-starter/* package aliases instead of relative imports",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["**/index.ts"],
    rules: {
      // Allow relative imports to Prisma generated client
      "no-restricted-imports": "off",
    },
  },
];
