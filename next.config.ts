import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the site ships as plain files on Cloudflare.
  output: "export",
  // Static hosting has no image server; files in public/ are already compressed WebP.
  images: { unoptimized: true },
};

export default nextConfig;
