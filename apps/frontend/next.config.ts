import type { NextConfig } from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  output: 'standalone',
  transpilePackages: ['@splitty/shared'],
  outputFileTracingRoot: path.join(__dirname, '../../'),
};

export default nextConfig;
