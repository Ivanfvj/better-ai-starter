import type { KnipConfig } from "knip";

const config: KnipConfig = {
  $schema: "https://unpkg.com/knip@latest/schema.json",

  // Workspaces configuration for pnpm monorepo
  workspaces: {
    // Root workspace
    ".": {
      entry: ["turbo.json"],
      project: ["*.{js,ts,json}"],
      ignore: [
        "**/node_modules/**",
        "**/.next/**",
        "**/.turbo/**",
        "**/.cache/**",
        "**/build/**",
        "**/dist/**",
      ],
    },

    // Main Next.js application
    "apps/web": {
      // Next.js plugin auto-detects App Router pages, layouts, routes, middleware
      entry: [
        // Environment configuration
        "env.ts",
      ],
      ignore: [
        // Build artifacts
        "**/.next/**",
        "**/.cache/**",
        "**/.turbo/**",
        // Shadcn UI base components (not modified)
        "components/ui/**",
        // Test files
        "**/*.test.{ts,tsx}",
        "**/*.spec.{ts,tsx}",
      ],
    },

    // Documentation site
    "apps/docs": {
      // Next.js plugin auto-detects pages
      ignore: [
        "**/.next/**",
        "**/.cache/**",
        "**/.turbo/**",
        // Generated MDX files
        "**/.source/**",
      ],
    },

    // API package with tRPC
    "packages/api": {
      project: ["src/**/*.ts"],
      ignore: [
        "**/.cache/**",
        "**/dist/**",
      ],
    },

    // Auth package
    "packages/auth": {
      project: ["src/**/*.ts"],
      ignore: [
        "**/.cache/**",
        "**/dist/**",
      ],
    },

    // Prisma database package
    "packages/db": {
      project: ["src/**/*.ts"],
      ignore: [
        // Prisma config (requires DATABASE_URL env var)
        "prisma.config.ts",
        // Prisma generated files
        "prisma/generated/**",
        // Zod auto-generated schemas
        "prisma/generated/zod-schema/**",
        // Prisma migrations
        "prisma/migrations/**",
        // Seed data
        "prisma/seeds/**",
        "**/dist/**",
      ],
    },

    // Shared tooling packages
    "tooling/biome": {},
    "tooling/eslint": {
      entry: ["*.{js,ts}"],
      project: ["**/*.{js,ts}"],
    },
    "tooling/prettier": {
      entry: ["*.{js,ts}"],
      project: ["**/*.{js,ts}"],
    },
    "tooling/typescript": {
      entry: ["*.json"],
      project: ["**/*.json"],
    },
  },

  // Global ignore patterns
  ignore: [
    // Node modules
    "**/node_modules/**",
    // Build artifacts
    "**/.next/**",
    "**/.turbo/**",
    "**/.cache/**",
    "**/build/**",
    "**/dist/**",
    // Prisma files
    "**/prisma/generated/**",
    "**/prisma/migrations/**",
    "**/prisma.config.ts",
    // Test files
    "**/*.test.{ts,tsx,js,jsx}",
    "**/*.spec.{ts,tsx,js,jsx}",
    "**/__tests__/**",
    "**/__mocks__/**",
    // Config files that may have unused exports
    "**/*.config.{js,ts,mjs,cjs}",
    // Type declaration files
    "**/*.d.ts",
  ],

  // Ignore specific dependencies that are used indirectly
  ignoreDependencies: [
    // Biome
    "@biomejs/biome",
    // Build tools
    "tsdown",
    "ultracite",
  ],

  // Ignore binaries that are used via scripts
  ignoreBinaries: [],
};

export default config;
