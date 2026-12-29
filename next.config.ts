import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  experimental: {
    // Site e painel têm layouts raiz separados; a 404 fica em app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
