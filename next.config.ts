import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    domains: ["via.placeholder.com", "picsum.photos"],
  },
};

export default nextConfig;
