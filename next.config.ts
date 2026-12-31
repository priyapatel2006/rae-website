import type { NextConfig } from "next";
import imageWidths from "./src/lib/image-widths.json";

const nextConfig: NextConfig = {
  // Static site: `next build` writes plain HTML, CSS and JS to `out/`.
  output: "export",
  // Writes `/stay` as `stay/index.html`, which every static host can serve.
  trailingSlash: true,
  // Set by the Deploy workflow; empty when the site is served from the root.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: imageWidths,
    imageSizes: [],
  },
  experimental: {
    agentFeedback: true,
  },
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
