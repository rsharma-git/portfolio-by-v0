/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/RahulSharma.pdf', destination: '/RahulSharma-PM.pdf', permanent: true }]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
