import Breadcrumb from '@/components/layout/Breadcrumb';
import SpecialistsSection from '@/components/sections/SpecialistsSection';
import AppointmentSection from '@/components/sections/AppointmentSection';
import { SPECIALISTS, SITE } from '@/lib/data';

const SITE_URL = 'https://rz-clinic.ru';

// Имена врачей вынесены в заголовок и описание: по запросам вида
// «Рамазанова Зульфия стоматолог Астрахань» поисковику нужно за что зацепиться,
// а внутри карточек текст для него менее весом.
export const metadata = {
  title: 'Врачи клиники — Рамазанова Зульфия Шамилевна и команда',
  description:
    'Врачи стоматологии доктора Рамазановой Зульфии в Астрахани: ' +
    SPECIALISTS.map((s) => s.name.split(' ').slice(0, 2).join(' ')).join(', ') +
    '. Стаж, образование, специализация.',
  alternates: { canonical: '/spetsialisty' },
};

// Разметка врачей для поисковиков: связывает каждого специалиста
// с клиникой, помогает показывать карточку по запросу с именем врача.
const doctorsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: SPECIALISTS.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Physician',
      name: s.name,
      jobTitle: s.title,
      medicalSpecialty: 'Dentistry',
      image: `${SITE_URL}${s.photo}`,
      url: `${SITE_URL}/spetsialisty`,
      worksFor: {
        '@type': 'Dentist',
        name: SITE.name,
        url: SITE_URL,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'ул. Савушкина, д. 27',
        addressLocality: 'Астрахань',
        addressCountry: 'RU',
      },
    },
  })),
};

export default function SpecialistsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorsJsonLd) }}
      />
      <Breadcrumb items={[{ label: 'Специалисты', href: '/spetsialisty' }]} />
      <div className="bg-ink py-12">
        <div className="container">
          <h1 className="font-display font-extrabold text-dark mb-3" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>Специалисты</h1>
          <div className="gold-bar" />
          <p className="text-sm text-dark/60 max-w-xl mt-2">
            Наша команда — это врачи высшей категории с многолетним опытом. В команде — терапевты, хирург-имплантолог, ортопед и ортодонт.
          </p>
        </div>
      </div>
      <SpecialistsSection />
      <AppointmentSection />
    </>
  );
}
