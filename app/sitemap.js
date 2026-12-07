import { SERVICES, PORTFOLIO } from '@/lib/data';

const BASE = 'https://rz-clinic.ru';

// Карта сайта для поисковиков (Яндекс, Google).
// Next.js сам отдаёт её по адресу /sitemap.xml
export default function sitemap() {
  const now = new Date();

  const staticPages = [
    { path: '',                              priority: 1.0,  freq: 'weekly'  },
    { path: '/uslugi',                       priority: 0.9,  freq: 'monthly' },
    { path: '/tseny',                        priority: 0.9,  freq: 'weekly'  },
    { path: '/spetsialisty',                 priority: 0.8,  freq: 'monthly' },
    { path: '/otzyvy',                       priority: 0.8,  freq: 'weekly'  },
    { path: '/portfolio',                    priority: 0.7,  freq: 'monthly' },
    { path: '/o-nas',                        priority: 0.7,  freq: 'monthly' },
    { path: '/o-nas/dokumenty',              priority: 0.4,  freq: 'yearly'  },
    { path: '/o-nas/informatsiya-dlya-patsientov', priority: 0.5, freq: 'yearly' },
    { path: '/politika',                     priority: 0.3,  freq: 'yearly'  },
    { path: '/soglasie',                     priority: 0.3,  freq: 'yearly'  },
  ];

  return [
    ...staticPages.map(({ path, priority, freq }) => ({
      url: `${BASE}${path}`,
      lastModified: now,
      changeFrequency: freq,
      priority,
    })),
    ...SERVICES.map((s) => ({
      url: `${BASE}/uslugi/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    ...PORTFOLIO.map((p) => ({
      url: `${BASE}/portfolio/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
  ];
}
