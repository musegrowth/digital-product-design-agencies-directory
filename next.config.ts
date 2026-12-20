import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets teammates open the dev server by its LAN IP or a Cloudflare tunnel.
  allowedDevOrigins: ["192.168.51.35", "*.trycloudflare.com"],
  async redirects() {
    // Old addresses, kept working for bookmarks and search engines.
    return [
      // The directory pages moved under /categories; one page per service.
      { source: "/directory", destination: "/categories", permanent: true },
      { source: "/directory/services", destination: "/categories/services", permanent: true },
      { source: "/directory/services/:slug", destination: "/categories/:slug", permanent: true },
      // Top Lists was folded into the services index.
      { source: "/top-lists", destination: "/categories/services", permanent: true },
      // Pricing was removed; agencies apply through List your agency.
      { source: "/pricing", destination: "/list-your-agency", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "avatar.vercel.sh" },
    ],
  },
};

export default nextConfig;
