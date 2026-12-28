import type { NextConfig } from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  transpilePackages: ['@splitty/shared'],
  outputFileTracingRoot: path.join(__dirname, '../../'),
};

export default nextConfig;
