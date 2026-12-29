import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  transpilePackages: ['@awesome-boredom/data'],
  // GitHub Pages project site lives under /awesome-boredom/
  basePath: NODE_ENV === 'production' ? '/awesome-boredom' : '',
  assetPrefix: NODE_ENV === 'production' ? '/awesome-boredom' : '',
  images: { unoptimized: true },
};

export default nextConfig;
