import path from "node:path";
import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://lh3.googleusercontent.com",
  "connect-src 'self' ws: wss:",
  "frame-ancestors 'none'",
  "form-action 'self' https://accounts.google.com",
].join("; ");

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname, "../.."),
  async redirects() {
    if (process.env.NODE_ENV !== "development") return [];

    // Keep Google OAuth cookies on the same host as the local callback.
    const webPort = process.env.AMBIT_DEV_WEB_PORT || "3000";
    return [
      {
        source: "/:path*",
        has: [{ type: "header", key: "host", value: `127\\.0\\.0\\.1:${webPort}` }],
        destination: `http://localhost:${webPort}/:path*`,
        permanent: false,
      },
    ];
  },
  async rewrites() {
    const apiOrigin = process.env.API_ORIGIN || "http://127.0.0.1:3001";

    return {
      beforeFiles: [
        {
          source: "/api/:path*",
          destination: new URL("/api/:path*", apiOrigin).href,
        },
      ],
      fallback: [
        {
          source: "/:path((?!api(?:/|$)|_next(?:/|$)|.*\\.).+)",
          destination: "/",
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=()",
          },
          {
            key: "Content-Security-Policy",
            value: csp,
          },
          ...(isProd
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000",
                },
              ]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;

