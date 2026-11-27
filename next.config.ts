import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root explicitly so Turbopack doesn't try to infer it
  // from a lockfile in a parent directory outside this repo.
  turbopack: {
    root: __dirname,
  },
  // mongoose relies on Node APIs/optional native drivers that don't bundle
  // cleanly for the server runtime — keep it as a real external require.
  serverExternalPackages: ["mongoose"],
  // URLs inherited from the legacy site that Google and Bing still request.
  // They returned 404, which wastes crawl budget and strands anyone arriving
  // from an old link. Permanent, because each has a single canonical home.
  async redirects() {
    return [
      { source: "/eb2-niw", destination: "/services/eb2-niw", permanent: true },
      { source: "/o1-visa", destination: "/services/o1-visa", permanent: true },
      { source: "/free-evaluation", destination: "/consultation", permanent: true },
    ];
  },
};

export default nextConfig;
