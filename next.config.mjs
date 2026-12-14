/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators:false,
  serverExternalPackages: ["@prisma/adapter-mariadb", "mariadb"],
  allowedDevOrigins: ["127.0.0.1"],
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
