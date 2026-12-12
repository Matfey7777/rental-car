import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // always put page metadata (description, Open Graph) into <head>,
  // instead of streaming it into <body> on dynamic pages like /catalog/[carId]
  htmlLimitedBots: /.*/,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ac.goit.global',
        pathname: '/**',
      },
    ],
    qualities: [75],
  },
};

export default nextConfig;
