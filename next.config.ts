import type { NextConfig } from "next";
import path from "node:path";

const repoName = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  turbopack: {
    root: path.resolve(),
  },
  images: {
    unoptimized: true,
  },
  basePath: repoName,
  assetPrefix: repoName,
  trailingSlash: true,
};

export default nextConfig;
