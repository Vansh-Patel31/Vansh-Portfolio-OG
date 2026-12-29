import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Vansh-Portfolio-OG",
  assetPrefix: "/Vansh-Portfolio-OG/",
  devIndicators: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
