import './globals.css';
import { ModalProvider } from '@/lib/modal-context';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/widgets/WhatsAppButton';
import CookieBanner from '@/components/widgets/CookieBanner';
import ModalManager from '@/components/ui/ModalManager';
import Preloader from '@/components/widgets/Preloader';
import YandexMetrika from '@/components/widgets/YandexMetrika';
import { SITE } from '@/lib/data';

const SITE_URL = 'https://rz-clinic.ru';

export const metadata = {
  // Нужен, чтобы относительные пути картинок в OG превращались в абсолютные
  metadataBase: new URL(SITE_URL),
  title: { default: 'Стоматология доктора Рамазановой Зульфии | Астрахань', template: '%s | Стоматология Рамазановой' },
  description: 'Стоматология доктора Рамазановой Зульфии в Астрахани — имплантация зубов, ортодонтия, протезирование, эстетическая стоматология.',
  icons: {
    icon: '/logo-rz.png',
    apple: '/logo-rz.png',
  },
  // Превью при отправке ссылки в WhatsApp, Telegram, ВКонтакте
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: SITE_URL,
    siteName: SITE.name,
    title: 'Стоматология доктора Рамазановой Зульфии | Астрахань',
    description: 'Имплантация, ортодонтия, протезирование и лечение зубов в Астрахани. Первичная консультация бесплатная.',
    images: [{ url: '/team.jpg', width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Стоматология доктора Рамазановой Зульфии | Астрахань',
    description: 'Имплантация, ортодонтия, протезирование и лечение зубов в Астрахани.',
    images: ['/team.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Разметка Schema.org — помогает Яндексу и Google показывать клинику
// в локальном поиске с адресом, телефоном и часами работы.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: SITE.name,
  // Варианты написания названия — люди ищут клинику по-разному,
  // это помогает поисковику понять, что речь об одной организации
  alternateName: [
    'Клиника Рамазановой',
    'Стоматология Рамазановой',
    'Клиника доктора Рамазановой Зульфии',
    'RZ Clinic',
  ],
  description: 'Стоматологическая клиника в Астрахани: имплантация, ортодонтия, протезирование, терапия и хирургия.',
  url: SITE_URL,
  // Учредитель — чтобы сайт находился и по имени владельца клиники
  founder: {
    '@type': 'Person',
    name: SITE.director,
    jobTitle: 'Директор клиники, врач общей практики',
  },
  telephone: SITE.phones[0],
  email: SITE.email,
  image: `${SITE_URL}/team.jpg`,
  logo: `${SITE_URL}/logo-rz.png`,
  priceRange: '₽₽',
  currenciesAccepted: 'RUB',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Савушкина, д. 27',
    addressLocality: 'Астрахань',
    postalCode: '414056',
    addressRegion: 'Астраханская область',
    addressCountry: 'RU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 46.3569,
    longitude: 48.0499,
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
    opens: '09:00',
    closes: '20:00',
  }],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '155',
    bestRating: '5',
  },
  sameAs: [SITE.instagram, SITE.telegram],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ModalProvider>
          {/* Preloader: shown by CSS, hidden by client component on hydration */}
          <div id="preloader"><div id="preloader-ring" /></div>
          <Preloader />
          <Header />
          <main>{children}</main>
          <Footer />
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[400] flex flex-col items-end gap-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6 sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <WhatsAppButton />
            <CookieBanner />
          </div>
          <ModalManager />
          <YandexMetrika />
        </ModalProvider>
      </body>
    </html>
  );
}
