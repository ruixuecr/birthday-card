/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: "export",
  basePath: "/birthday-card",
  assetPrefix: "/birthday-card/",
};

export default nextConfig;
