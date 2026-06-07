/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
    formats: ['image/webp', 'image/avif'],
  },
  i18n: {
    locales: ['ru'],
    defaultLocale: 'ru',
  },
};

module.exports = nextConfig;
