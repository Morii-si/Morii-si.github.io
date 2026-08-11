import type { NextConfig } from "next";

const isStaticExport = process.env.TENCENT_STATIC_EXPORT === "1" || process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
};

export default nextConfig;
