import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@lead-collector/db"],
};

export default nextConfig;
