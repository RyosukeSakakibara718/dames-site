import type { NextConfig } from "next";

// GitHub Pages project page (https://ryosukesakakibara718.github.io/dames-site/)
// needs a matching basePath/assetPrefix or every asset 404s.
const repoBasePath = "/dames-site";

const nextConfig: NextConfig = {
  output: "export",
  basePath: repoBasePath,
  assetPrefix: repoBasePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
