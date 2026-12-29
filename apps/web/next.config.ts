import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  // Production routes /api through Caddy (D9); only local development proxies here.
  if (phase !== PHASE_DEVELOPMENT_SERVER) {
    return {};
  }

  const apiOrigin = process.env.BILLNOSH_API_ORIGIN ?? "http://127.0.0.1:8080";
  return {
    async rewrites() {
      return [{ source: "/api/:path*", destination: `${apiOrigin}/api/:path*` }];
    },
  };
}
