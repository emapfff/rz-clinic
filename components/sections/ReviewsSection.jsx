'use client';
import { useState } from 'react';
import Link from 'next/link';
import { REVIEWS } from '@/lib/data';

function ReviewCard({ review }) {
  return (
    <div className="flex-shrink-0 w-[85vw] sm:w-80 bg-ink-2 border border-ink-6 rounded-lg p-5 sm:p-6
      hover:border-gold/30 hover:shadow-[0_6px_24px_rgba(95,109,117,.1)] transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="font-display font-bold text-dark text-sm">{review.name}</div>
          <div className="text-[11px] text-dark/50 mt-0.5">{review.date}</div>
        </div>
        <div className="flex gap-0.5">
          {[1,2,3,4,5].map((s) => (
            <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="#5f6d75"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>
          ))}
        </div>
      </div>
      <p className="text-sm text-dark/65 leading-relaxed">{review.text}</p>
      <div className="mt-4 h-0.5 w-1/4 bg-gold/40 rounded-full" />
    </div>
  );
}

export default function ReviewsSection() {
  const [track, setTrack] = useState(null);

  const scroll = (dir) => {
    track?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-20 bg-ink-4">
      <div className="container">
        <div className="flex items-end justify-between mb-8 sm:mb-12">
          <div>
            <span className="section-label">Говорят пациенты</span>
            <h2 className="section-title">Отзывы</h2>
            <div className="gold-bar" />
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex gap-2">
              <button onClick={() => scroll(-1)}
                className="w-9 h-9 rounded-full border border-ink-6 flex items-center justify-center text-dark/40 hover:border-gold hover:text-gold transition-all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6"/></svg>
              </button>
              <button onClick={() => scroll(1)}
                className="w-9 h-9 rounded-full border border-ink-6 flex items-center justify-center text-dark/40 hover:border-gold hover:text-gold transition-all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9,18 15,12 9,6"/></svg>
              </button>
            </div>
            <Link href="/otzyvy" className="text-xs font-display font-semibold text-gold/60 hover:text-gold uppercase tracking-wider transition-colors">
              Все отзывы →
            </Link>
          </div>
        </div>

        {/* Swipe hint — mobile only */}
        <p className="sm:hidden text-[11px] text-dark/35 mb-3 flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          Листайте вправо
        </p>

        <div ref={setTrack}
          className="flex gap-4 overflow-x-auto pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
          {REVIEWS.map((r, i) => <ReviewCard key={i} review={r} />)}
        </div>
      </div>
    </section>
  );
}
