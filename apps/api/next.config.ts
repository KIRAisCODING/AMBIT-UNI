import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname, "../.."),
  async redirects() {
    if (process.env.NODE_ENV !== "development") return [];

    const webPort = process.env.AMBIT_DEV_WEB_PORT || "3000";
    return [{ source: "/", destination: `http://localhost:${webPort}/`, permanent: false }];
  },
};

export default nextConfig;
