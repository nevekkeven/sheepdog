import type { NextConfig } from "next";

// In production (GitHub Pages) the site lives under /sheepdog.
// Locally we stay at the root to keep localhost:3000 simple.
const basePath = process.env.NODE_ENV === "production" ? "/sheepdog" : "";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export",              // generates a static site in /out
  basePath,
  trailingSlash: true,
  images: { unoptimized: true }, // next/image without a server
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
