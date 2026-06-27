import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "solucionesastra.github.io",
        pathname: "/astra-motion-assets/**",
      },
    ],
  },
};

export default nextConfig;
