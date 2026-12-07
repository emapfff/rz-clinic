import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/layout/Breadcrumb';
import AppointmentSection from '@/components/sections/AppointmentSection';
import PriceDropdown from '@/components/ui/PriceDropdown';
import { SERVICES, PRICES, SITE } from '@/lib/data';

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

const serviceSearchTitles = {
  lechenie: 'Лечение зубов в Астрахани',
  ortodontiya: 'Ортодонтия и брекеты в Астрахани',
  ortopediya: 'Протезирование зубов в Астрахани',
  hirurgiya: 'Имплантация и удаление зубов в Астрахани',
};

export async function generateMetadata({ params }) {
  const svc = SERVICES.find((s) => s.slug === params.slug);
  if (!svc) return {};
  return {
    title: serviceSearchTitles[svc.slug] ?? svc.title,
    description: svc.desc,
    alternates: { canonical: `/uslugi/${svc.slug}` },
  };
}

function SectionRenderer({ sections }) {
  return (
    <div className="space-y-5">
      {sections.map((section, i) => {
        if (section.type === 'heading') {
          return (
            <h2
              key={i}
              className="font-display font-bold text-dark text-lg border-l-2 border-gold pl-3 mt-7 first:mt-0"
            >
              {section.text}
            </h2>
          );
        }

        if (section.type === 'paragraph') {
          return (
            <p key={i} className="text-base text-dark/75 leading-relaxed">
              {section.text}
            </p>
          );
        }

        if (section.type === 'list') {
          return (
            <ul key={i} className="space-y-2">
              {section.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-base text-dark/75">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-1.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          );
        }

        return null;
      })}
    </div>
  );
}

export default function ServicePage({ params }) {
  const svc = SERVICES.find((s) => s.slug === params.slug);
  if (!svc) notFound();

  const related = SERVICES.filter((s) => s.slug !== svc.slug).slice(0, 4);
  const prices = svc.priceCategory ? (PRICES[svc.priceCategory] || []) : [];

  return (
    <>
      <Breadcrumb items={[{ label: 'Услуги', href: '/uslugi' }, { label: svc.title, href: `/uslugi/${svc.slug}` }]} />

      {/* Hero */}
      <div className="bg-ink py-14">
        <div className="container">
          <div className="mb-4">
            <h1 className="font-display font-extrabold text-dark" style={{ fontSize: 'clamp(32px, 3.5vw, 48px)' }}>
              {svc.title}
            </h1>
            <p className="text-gold/70 text-sm mt-1">{svc.short}</p>
          </div>
          <div className="gold-bar" />
        </div>
      </div>

      {/* Content */}
      <section className="py-14 bg-ink-4">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-10">

            {/* Main column — 2/3 */}
            <div className="lg:col-span-2 space-y-8">

              {/* SVG illustration */}
              {svc.image && (
                <div>
                  <div className="rounded-xl overflow-hidden border border-ink-6 bg-ink-2 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={svc.image}
                      alt={`Иллюстрация — ${svc.title}`}
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                  </div>
                  <a href={svc.image} target="_blank" rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:text-gold-dark">
                    Открыть схему крупнее ↗
                  </a>
                </div>
              )}

              {/* Lead paragraph */}
              <p className="text-base text-dark/80 leading-relaxed border-l-2 border-gold/50 pl-4 py-0.5">
                {svc.desc}
              </p>

              {/* Sections */}
              <SectionRenderer sections={svc.sections} />

              {/* Price accordion */}
              {prices.length > 0 && (
                <PriceDropdown title={svc.priceCategory} items={prices} />
              )}
            </div>

            {/* Sidebar — 1/3 */}
            <div className="space-y-4">

              {/* Free consultation banner */}
              <div className="bg-gradient-to-b from-gold/10 to-transparent border border-gold/25 rounded-lg p-5 text-center">
                <div className="text-2xl mb-2">🩺</div>
                <div className="font-display font-bold text-dark text-sm mb-1">Консультация бесплатная</div>
                <p className="text-xs text-dark/55 leading-relaxed">
                  Осмотр, рентгеновский снимок и составление плана лечения с указанием стоимости — без оплаты.
                </p>
              </div>

              {/* Other services */}
              <div className="bg-ink-2 border border-ink-6 rounded-lg p-5">
                <div className="text-xs font-display font-semibold uppercase tracking-wider text-gold mb-3">Другие услуги</div>
                <div className="space-y-1">
                  {related.map((s) => (
                    <Link key={s.slug} href={`/uslugi/${s.slug}`}
                      className="flex items-center gap-2 py-1.5 text-sm text-dark/60 hover:text-gold transition-colors">
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Contacts */}
              <div className="bg-ink-2 border border-ink-6 rounded-lg p-5 text-sm text-dark/60 space-y-2">
                <div className="font-display font-semibold text-gold text-xs uppercase tracking-wider mb-2">Контакты</div>
                <div>📞 {SITE.phones[0]}</div>
                <div>📍 {SITE.addresses[0]}</div>
                <div>🕐 {SITE.hours}</div>
              </div>

              {/* All prices link */}
              <Link href="/tseny"
                className="flex items-center justify-center gap-2 w-full py-3 border border-gold/40 text-gold text-xs font-display font-semibold rounded tracking-wide hover:border-gold hover:bg-gold/5 transition-colors">
                Все цены клиники →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
