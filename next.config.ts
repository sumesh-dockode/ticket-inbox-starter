import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Cache Components: 'use cache', cacheLife, cacheTag, updateTag.
  // Do not turn this off — Part C depends on it.
  cacheComponents: true,
  partialPrefetching: true,
}

export default nextConfig
