import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d2xsxph8kpxj0f.cloudfront.net",
      },
    ],
  },
  async redirects() {
    return [
      // Redirect decommissioned /fabric/national routes to /locations in a single hop
      {
        source: "/fabric/national",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/fabric/national/:path*",
        destination: "/locations",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;


