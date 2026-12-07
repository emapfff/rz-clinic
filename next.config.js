/** @type {import('next').NextConfig} */
const nextConfig = {
  // Собирает минимальный самодостаточный сервер в .next/standalone —
  // образ Docker получается ~200 МБ вместо ~1 ГБ.
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'rz-clinic.ru' },
      { protocol: 'https', hostname: 'ortodont-c.ru' },
      { protocol: 'https', hostname: 'placehold.co' },
    ],
  },
  // Адреса, которые когда-то попали в прайс-лист 2ГИС, но таких страниц на сайте
  // нет. Перенаправляем, чтобы переходы из карточки 2ГИС не упирались в 404.
  async redirects() {
    return [
      { source: '/uslugi/terapiya',    destination: '/uslugi/lechenie', permanent: true },
      { source: '/uslugi/diagnostika', destination: '/tseny',           permanent: true },
    ];
  },
  async headers() {
    return [
      // Статика (картинки, шрифты, документы) — кешируем надолго
      {
        source: '/:path*.(jpg|jpeg|png|gif|webp|svg|ico|woff|woff2|ttf|pdf|docx)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, immutable' },
        ],
      },
      // API — не кешировать никогда
      {
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, must-revalidate' },
        ],
      },
      // Безопасность — на все страницы
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
