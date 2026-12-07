import Link from 'next/link';
import Breadcrumb from '@/components/layout/Breadcrumb';
import AppointmentSection from '@/components/sections/AppointmentSection';
import { PORTFOLIO } from '@/lib/data';

export const metadata = {
  alternates: { canonical: '/portfolio' },
  title: 'Портфолио',
  description: 'Клинические случаи и примеры работ стоматологии доктора Рамазановой Зульфии в Астрахани.',
};

const CAT_COLORS = {
  'Имплантация':  'text-gold/80 bg-gold/10 border-gold/25',
  'Ортопедия':    'text-purple-400 bg-purple-400/10 border-purple-400/20',
  'Терапия':      'text-green-400 bg-green-400/10 border-green-400/20',
  'Профилактика': 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  'Хирургия':     'text-red-400 bg-red-400/10 border-red-400/20',
  'Ортодонтия':   'text-blue-400 bg-blue-400/10 border-blue-400/20',
};

function PortfolioCard({ item }) {
  const hasPair = item.before && item.after;

  return (
    <Link href={`/portfolio/${item.slug}`}
      className="block bg-ink-2 border border-ink-6 rounded-xl overflow-hidden
        hover:border-gold/30 hover:shadow-[0_8px_28px_rgba(95,109,117,.1)]
        hover:-translate-y-0.5 transition-all duration-300 group">

      {/* Image area */}
      <div className="relative overflow-hidden border-b border-ink-6" style={{ aspectRatio: '4/3' }}>
        {hasPair ? (
          /* Before / After split */
          <div className="absolute inset-0 flex">
            <div className="relative w-1/2 overflow-hidden border-r border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.before} alt="До" className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute bottom-2 left-2 text-[11px] font-display font-bold
                bg-black/55 text-white/90 px-2 py-0.5 rounded tracking-widest">ДО</span>
            </div>
            <div className="relative w-1/2 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.after} alt="После" className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute bottom-2 right-2 text-[11px] font-display font-bold
                bg-gold/80 text-white px-2 py-0.5 rounded tracking-widest">ПОСЛЕ</span>
            </div>
            {/* Centre divider line */}
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/20 pointer-events-none" />
          </div>
        ) : (
          /* Single photo */
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.title}
              className="absolute inset-0 w-full h-full object-cover
                group-hover:scale-105 transition-transform duration-500" />
          </div>
        )}
      </div>

      {/* Caption */}
      <div className="p-4">
        <span className={`inline-block text-[10px] font-display font-semibold px-2 py-0.5 rounded border mb-2
          ${CAT_COLORS[item.category] || 'text-gold/70 bg-gold/10 border-gold/20'}`}>
          {item.category}
        </span>
        <h3 className="font-display font-semibold text-sm text-dark/80 leading-snug group-hover:text-gold transition-colors">
          {item.title}
        </h3>
        <div className="mt-2 flex items-center gap-1 text-[11px] text-dark/35 group-hover:text-gold/60 transition-colors">
          <span>Смотреть подробнее</span>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9,18 15,12 9,6"/>
          </svg>
        </div>
      </div>
    </Link>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Портфолио', href: '/portfolio' }]} />

      <div className="bg-ink py-12">
        <div className="container">
          <h1 className="font-display font-extrabold text-dark mb-3"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>Портфолио</h1>
          <div className="gold-bar" />
          <p className="text-sm text-dark/60 max-w-xl mt-2">
            Реальные результаты лечения наших пациентов.
          </p>
        </div>
      </div>

      <section className="py-12 bg-ink-4">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO.map((item, i) => (
              <PortfolioCard key={i} item={item} />
            ))}
          </div>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
