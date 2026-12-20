import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Case studies were renamed in the redesign; keep the old links working.
  async redirects() {
    return [
      { source: "/work/visaprime", destination: "/work/dream-visa-consultancy", permanent: true },
      { source: "/work/restaurant-management-system", destination: "/work/gulshan-cafe-rms", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
