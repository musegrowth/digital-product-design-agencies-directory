import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Logos and badges are small local files; serving them as-is works on any
  // host, including Cloudflare Workers, without a paid image service.
  images: { unoptimized: true },
  // Lets teammates open the dev server by its LAN IP or a Cloudflare tunnel.
  allowedDevOrigins: ["192.168.51.35", "*.trycloudflare.com"],
  async redirects() {
    // Old addresses, kept working for bookmarks and search engines.
    return [
      // The site lives on www; send the bare domain there, keeping the path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "digitalproductdesignagencies.com" }],
        destination: "https://www.digitalproductdesignagencies.com/:path*",
        permanent: true,
      },
      // The directory pages moved under /categories; one page per service.
      { source: "/directory", destination: "/categories", permanent: true },
      { source: "/directory/services", destination: "/categories/services", permanent: true },
      { source: "/directory/services/:slug", destination: "/categories/:slug", permanent: true },
      // Top Lists was folded into the services index.
      { source: "/top-lists", destination: "/categories/services", permanent: true },
      // Pricing was removed; agencies apply through List your agency.
      { source: "/pricing", destination: "/list-your-agency", permanent: true },
      // Sign in was removed; there are no accounts.
      { source: "/login", destination: "/", permanent: true },
      // Search moved into the navbar and the agencies page filters.
      { source: "/search", destination: "/agencies", permanent: true },
      // The team workspace and rewards pages were removed with accounts and pricing.
      { source: "/for-enterprises", destination: "/submit-project", permanent: true },
      { source: "/for-enterprises/rewards", destination: "/submit-project", permanent: true },
    ];
  },
};

export default nextConfig;
