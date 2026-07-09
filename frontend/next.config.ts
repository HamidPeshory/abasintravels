import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only enable static export in production (Hostinger sets NODE_ENV=production)
  // In dev mode, this is ignored so rewrites work for API proxy
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    // Only active during `next dev` — ignored in static export
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:5000/api/:path*",
      },
    ];
  },
};

export default nextConfig;
