import Breadcrumb from '@/components/layout/Breadcrumb';
import AppointmentSection from '@/components/sections/AppointmentSection';
import ProDoctorovWidget from '@/components/widgets/ProDoctorovWidget';
import { fetchReviews } from '@/lib/fetchReviews';

export const metadata = {
  alternates: { canonical: '/otzyvy' },
  title: 'Отзывы',
  description: 'Отзывы пациентов о клинике доктора Рамазановой Зульфии в Астрахани.',
};

// ISR: страница перестраивается не чаще чем раз в 30 минут
export const revalidate = 1800;

function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="12" height="12" viewBox="0 0 24 24"
          fill={s <= rating ? '#5f6d75' : 'none'}
          stroke={s <= rating ? '#5f6d75' : '#5f6d75'}
          strokeWidth="1.5">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ))}
    </div>
  );
}

function Avatar({ name, src }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />;
  }
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center flex-shrink-0">
      <span className="text-xs font-display font-bold text-gold">{initials}</span>
    </div>
  );
}

export default async function ReviewsPage() {
  const { reviews, total, source } = await fetchReviews(10);

  return (
    <>
      <Breadcrumb items={[{ label: 'Отзывы', href: '/otzyvy' }]} />

      <div className="bg-ink py-12">
        <div className="container flex items-end gap-6 flex-wrap">
          <div>
            <h1 className="font-display font-extrabold text-dark mb-3"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              Отзывы
            </h1>
            <div className="gold-bar" />
          </div>
          {source === '2gis' && total && (
            <div className="mb-3 flex items-center gap-2 text-sm text-dark/50">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {total} отзывов на 2ГИС
            </div>
          )}
        </div>
      </div>

      <section className="py-12 bg-ink-4">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviews.map((r) => (
              <div key={r.id}
                className="bg-ink-2 border border-ink-6 rounded-lg p-6 hover:border-gold/30 transition-colors flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-start gap-3">
                  <Avatar name={r.name} src={r.avatar} />
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-bold text-dark text-sm leading-tight truncate">{r.name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Stars rating={r.rating} />
                      {r.date && <span className="text-xs text-dark/40">{r.date}</span>}
                    </div>
                  </div>
                  {r.url && (
                    <a href={r.url} target="_blank" rel="noreferrer"
                      className="flex-shrink-0 text-[10px] text-gold/50 hover:text-gold transition-colors flex items-center gap-1">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                      2ГИС
                    </a>
                  )}
                </div>

                {/* Text */}
                <p className="text-sm text-dark/65 leading-relaxed flex-1">{r.text}</p>

                <div className="h-px w-1/4 bg-gold/25 rounded-full" />
              </div>
            ))}
          </div>

          {/* Source badge + CTA */}
          <div className="mt-10 text-center bg-ink-2 border border-ink-6 rounded-lg p-8">
            {source === '2gis' ? (
              <>
                <h3 className="font-display font-bold text-dark text-lg mb-2">Оставьте отзыв</h3>
                <p className="text-sm text-dark/55 mb-4">Ваш отзыв появится здесь автоматически</p>
              </>
            ) : (
              <>
                <h3 className="font-display font-bold text-dark text-lg mb-2">Поделитесь своим опытом</h3>
                <p className="text-sm text-dark/55 mb-4">Оставьте отзыв на 2ГИС или Яндекс.Картах</p>
              </>
            )}
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://2gis.ru/astrakhan/firm/70000001083815904/tab/reviews"
                target="_blank" rel="noreferrer"
                className="btn-outline text-sm px-5 py-2.5">2ГИС</a>
              <a href="https://yandex.ru/maps/?text=Стоматология%20доктора%20Рамазановой%20Зульфии%20Астрахань"
                target="_blank" rel="noreferrer"
                className="btn-outline text-sm px-5 py-2.5">Яндекс</a>
            </div>
          </div>

          {/* Виджет ПроДокторов. Не отображается, пока не заполнен
              (см. components/widgets/ProDoctorovWidget.jsx) */}
          <ProDoctorovWidget className="mt-8" />
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
