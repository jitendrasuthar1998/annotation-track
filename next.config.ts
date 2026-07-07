import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Silence the workspace root detection warning caused by a lockfile in your home directory
    root: __dirname,
  }
};

export default nextConfig;
