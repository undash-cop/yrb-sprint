import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/services/:slug.md",
        destination: "/service-markdown/:slug"
      },
      {
        source: "/brands/:slug.md",
        destination: "/brand-markdown/:slug"
      },
      {
        source: "/guides/:slug.md",
        destination: "/guide-markdown/:slug"
      }
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value: '</llms.txt>; rel="describedby"'
          }
        ]
      }
    ];
  }
};

export default nextConfig;
