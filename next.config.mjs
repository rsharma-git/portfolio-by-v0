/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/RahulSharma.pdf', destination: '/RSharma-PM.pdf', permanent: true },
      { source: '/RahulSharma-PM.pdf', destination: '/RSharma-PM.pdf', permanent: true },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
