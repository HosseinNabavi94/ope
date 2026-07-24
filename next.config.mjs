/** @type {import('next').NextConfig} */
const nextConfig = {
  // پروژه بدون خطای تایپ کامپایل می‌شود، بنابراین بررسی تایپ در بیلد فعال است.
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
