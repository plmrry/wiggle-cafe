/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  images: {
    unoptimized: true,
  },
  partialPrefetching: true,
  turbopack: {
    ignoreIssue: [
      {
        description: /Turbopack couldn't resolve 'undefined'/,
        path: /\/@ffmpeg\/ffmpeg\/dist\/esm\/classes\.js$/,
        title: /Module not found: Can't resolve/,
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
