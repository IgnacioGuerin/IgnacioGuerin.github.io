import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // 404 propia con su propio <html> (hay un layout raíz por idioma).
  experimental: { globalNotFound: true },
};

export default nextConfig;
