import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // The artwork contains small text that smears at the default quality.
    qualities: [90],
  },
};

export default nextConfig;
