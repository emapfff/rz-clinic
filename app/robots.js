// Правила для поисковых роботов.
// Next.js отдаёт файл по адресу /robots.txt
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Служебные адреса индексировать не нужно
      disallow: ['/api/'],
    },
    sitemap: 'https://rz-clinic.ru/sitemap.xml',
    host: 'https://rz-clinic.ru',
  };
}
