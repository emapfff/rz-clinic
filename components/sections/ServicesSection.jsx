import Link from 'next/link';
import { SERVICES } from '@/lib/data';

function ServiceCard({ service }) {
  return (
    <div className="group relative flex flex-col bg-ink-2 border border-ink-6 rounded-lg overflow-hidden
      hover:border-gold/40 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(95,109,117,.15)]">
      {/* Colour accent top */}
      <div className="h-0.5 bg-gold w-0 group-hover:w-full transition-all duration-500" />

      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-display font-bold text-lg text-dark mb-2 group-hover:text-gold transition-colors duration-200">
          {service.title}
        </h3>
        <p className="text-sm text-dark/60 leading-relaxed flex-1 mb-4">{service.desc}</p>
        <Link href={`/uslugi/${service.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 text-xs font-display font-semibold text-gold/70 hover:text-gold transition-colors uppercase tracking-wider">
          Подробнее
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9,18 15,12 9,6"/></svg>
        </Link>
      </div>

      {/* Bottom accent line */}
      <div className="h-0.5 bg-gradient-to-r from-gold/0 via-gold/30 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

export default function ServicesSection({ limit }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section className="py-20 bg-ink">
      <div className="container">
        <div className="mb-12">
          <span className="section-label">Что мы лечим</span>
          <h2 className="section-title">Наши услуги</h2>
          <div className="gold-bar" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
        {limit && (
          <div className="mt-10 text-center">
            <Link href="/uslugi" className="btn-outline px-8 py-3">Все услуги</Link>
          </div>
        )}
      </div>
    </section>
  );
}
