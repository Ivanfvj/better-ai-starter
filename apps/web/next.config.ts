import type { NextConfig } from "next";

import "./env";

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  transpilePackages: ["shiki", "@t3-oss/env-nextjs"],
  serverExternalPackages: ["pg", "pg-native"],
};

export default nextConfig;
