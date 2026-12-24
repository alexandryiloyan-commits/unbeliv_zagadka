import type { NextConfig } from "next";

// STATIC_EXPORT=1  -> сборка для GitHub Pages (статические файлы в out/)
// NEXT_PUBLIC_BASE_PATH=/имя-репозитория  -> префикс путей для Pages-подкаталога
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isStatic
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
