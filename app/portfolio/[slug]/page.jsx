import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { PORTFOLIO } from '@/lib/data';
import PortfolioViewer from '@/components/ui/PortfolioViewer';

export function generateStaticParams() {
  return PORTFOLIO.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const item = PORTFOLIO.find((p) => p.slug === params.slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.desc,
    alternates: { canonical: `/portfolio/${item.slug}` },
  };
}

const CAT_COLORS = {
  'Имплантация':  'text-gold/80 bg-gold/10 border-gold/25',
  'Ортопедия':    'text-purple-400 bg-purple-400/10 border-purple-400/20',
  'Терапия':      'text-green-400 bg-green-400/10 border-green-400/20',
  'Профилактика': 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  'Хирургия':     'text-red-400 bg-red-400/10 border-red-400/20',
  'Ортодонтия':   'text-blue-400 bg-blue-400/10 border-blue-400/20',
};

export default function PortfolioCasePage({ params }) {
  const idx  = PORTFOLIO.findIndex((p) => p.slug === params.slug);
  if (idx === -1) notFound();

  const item = PORTFOLIO[idx];
  const prev = PORTFOLIO[idx - 1] ?? null;
  const next = PORTFOLIO[idx + 1] ?? null;

  return (
    <>
      <Breadcrumb items={[
        { label: 'Портфолио', href: '/portfolio' },
        { label: item.title },
      ]} />

      {/* Header */}
      <div className="bg-ink py-10 border-b border-ink-6">
        <div className="container">
          <span className={`inline-block text-[11px] font-display font-semibold px-2.5 py-0.5 rounded border mb-3
            ${CAT_COLORS[item.category] || 'text-gold/70 bg-gold/10 border-gold/20'}`}>
            {item.category}
          </span>
          <h1 className="font-display font-extrabold text-dark mb-2"
            style={{ fontSize: 'clamp(22px, 3.5vw, 40px)' }}>
            {item.title}
          </h1>
          {item.desc && (
            <p className="text-sm text-dark/60 max-w-2xl">{item.desc}</p>
          )}
        </div>
      </div>

      {/* Main viewer */}
      <div className="bg-ink-4 py-10">
        <div className="container">
          <PortfolioViewer item={item} />
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="bg-ink border-t border-ink-6 py-8">
        <div className="container flex items-center justify-between gap-4">
          {prev ? (
            <Link href={`/portfolio/${prev.slug}`}
              className="flex items-center gap-3 group max-w-xs">
              <div className="w-8 h-8 rounded-full border border-ink-6 flex items-center justify-center
                group-hover:border-gold group-hover:text-gold text-dark/30 transition-all shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15,18 9,12 15,6"/>
                </svg>
              </div>
              <div>
                <div className="text-[10px] text-dark/35 uppercase tracking-wider font-display">Предыдущий</div>
                <div className="text-sm text-dark/70 group-hover:text-gold transition-colors leading-snug line-clamp-1">
                  {prev.title}
                </div>
              </div>
            </Link>
          ) : <div />}

          <Link href="/portfolio"
            className="text-xs text-dark/40 hover:text-gold transition-colors font-display shrink-0">
            Все случаи
          </Link>

          {next ? (
            <Link href={`/portfolio/${next.slug}`}
              className="flex items-center gap-3 group max-w-xs text-right">
              <div>
                <div className="text-[10px] text-dark/35 uppercase tracking-wider font-display">Следующий</div>
                <div className="text-sm text-dark/70 group-hover:text-gold transition-colors leading-snug line-clamp-1">
                  {next.title}
                </div>
              </div>
              <div className="w-8 h-8 rounded-full border border-ink-6 flex items-center justify-center
                group-hover:border-gold group-hover:text-gold text-dark/30 transition-all shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9,18 15,12 9,6"/>
                </svg>
              </div>
            </Link>
          ) : <div />}
        </div>
      </div>

      {/* Other cases */}
      <div className="bg-ink-4 border-t border-ink-6 py-10">
        <div className="container">
          <h2 className="font-display font-bold text-dark/70 text-sm uppercase tracking-widest mb-5">
            Другие случаи
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {PORTFOLIO.filter((p) => p.slug !== item.slug).map((p) => {
              const thumb = p.after ?? p.before ?? p.image;
              return (
                <Link key={p.slug} href={`/portfolio/${p.slug}`}
                  className="group rounded-lg overflow-hidden border border-ink-6
                    hover:border-gold/40 transition-all duration-200
                    hover:shadow-[0_4px_16px_rgba(95,109,117,.12)]">
                  <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumb} alt={p.title}
                      className="absolute inset-0 w-full h-full object-cover
                        group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-2.5 bg-ink-2">
                    <div className="text-[11px] text-dark/60 font-display leading-snug line-clamp-2
                      group-hover:text-gold transition-colors">
                      {p.title}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
