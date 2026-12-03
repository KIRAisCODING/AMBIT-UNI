import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname, "../.."),
  async redirects() {
    if (process.env.NODE_ENV !== "development") return [];

    return [{ source: "/", destination: "http://localhost:3000/", permanent: false }];
  },
};

export default nextConfig;
