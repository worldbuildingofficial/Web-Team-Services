import type { NextConfig } from "next";

const isStaticExport = process.env.HOSTINGER_STATIC === "true";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      images: {
        unoptimized: true,
      },
      turbopack: {
        rules: {
          "*.css": {
            loaders: ["@tailwindcss/turbopack"],
            as: "*.css",
          },
        },
      },
    }
  : {
      /* config options here */
      cacheComponents: true,
      partialPrefetching: true,
      turbopack: {
        rules: {
          "*.css": {
            loaders: ["@tailwindcss/turbopack"],
            as: "*.css",
          },
        },
      },
    };

export default nextConfig;
