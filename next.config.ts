import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  compiler: {
    removeConsole: false
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost'
      },
      {
        protocol: 'https',
        hostname: 'localhost'
      }
    ]
  },
  experimental: {
    scrollRestoration: true,
    turbopackFileSystemCacheForDev: true,
    webpackBuildWorker: true,
    optimizePackageImports: ['lucide-react', '@radix-ui/react-slot']
  }
};

export default nextConfig;
