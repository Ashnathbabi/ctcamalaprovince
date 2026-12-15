/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators:false,
  serverExternalPackages: ["@prisma/adapter-mariadb", "mariadb"],
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/uploads/**" },
    ],
  },
  experimental: {
    agentFeedback: true,
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
