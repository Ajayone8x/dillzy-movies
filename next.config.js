/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "storage.hicine.info" },
      { protocol: "https", hostname: "**.hicine.info" },
    ],
    unoptimized: true,
  },
};

module.exports = nextConfig;
