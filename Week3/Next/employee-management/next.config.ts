import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "src/styles")],
  },
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
