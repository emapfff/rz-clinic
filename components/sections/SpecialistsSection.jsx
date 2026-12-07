'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SPECIALISTS } from '@/lib/data';
import { useModal } from '@/lib/modal-context';

function DoctorCard({ doctor }) {
  const { openBook } = useModal();
  const [flipped, setFlipped] = useState(false);

  return (
    <div style={{ perspective: '1000px' }}>
      <div
        className="relative w-full cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        onClick={() => setFlipped((f) => !f)}
      >

        {/* ── FRONT ── */}
        <div
          className="w-full rounded-xl overflow-hidden border border-ink-6 bg-ink-2"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
            {doctor.photo ? (
              <Image
                src={doctor.photo}
                alt={doctor.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 33vw, 264px"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-ink-3 to-ink-4 flex items-center justify-center">
                <span className="font-display font-extrabold text-gold/40 text-4xl">{doctor.initials}</span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2/90 to-transparent" />
            <div className="absolute top-3 right-3 bg-gold text-white text-[10px] font-display font-bold px-2 py-1 rounded shadow">
              {doctor.exp}
            </div>
            <div className="absolute bottom-2 left-0 right-0 flex justify-center">
              <span className="text-dark/40 text-[10px] font-display tracking-widest uppercase flex items-center gap-1">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/>
                </svg>
                <span className="hidden sm:inline">наведите</span>
                <span className="sm:hidden">нажмите</span>
              </span>
            </div>
          </div>

          <div className="px-3 sm:px-4 py-3 sm:py-3.5">
            <h3 className="font-display font-bold text-dark text-xs sm:text-sm leading-snug mb-1">{doctor.name}</h3>
            <p className="text-[10px] sm:text-[11px] text-gold/80 font-display font-medium leading-tight">{doctor.title}</p>
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          className="absolute inset-0 w-full rounded-xl border border-gold/35 bg-ink-2 flex flex-col"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold to-transparent rounded-t-xl" />

          <div className="flex flex-col flex-1 p-3 sm:p-4 gap-2 sm:gap-3 overflow-y-auto">
            {/* Name */}
            <div className="border-b border-ink-6 pb-2 sm:pb-3">
              <h3 className="font-display font-bold text-gold text-xs sm:text-sm leading-snug">{doctor.name}</h3>
              <p className="text-[10px] sm:text-xs text-dark/65 mt-0.5 leading-tight">{doctor.title}</p>
            </div>

            {/* Education */}
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-1.5">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#5f6d75" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                <span className="text-[10px] font-display font-bold text-gold uppercase tracking-wide">Образование</span>
              </div>
              <p className="text-[10px] sm:text-xs text-dark/75 leading-relaxed line-clamp-4 sm:line-clamp-5">{doctor.education}</p>
            </div>

            {/* Schedule */}
            <div className="bg-ink-3 rounded-lg px-2 sm:px-3 py-2 border border-ink-6">
              <div className="flex items-center gap-1.5 mb-1">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#5f6d75" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                </svg>
                <span className="text-[10px] font-display font-bold text-gold uppercase tracking-wide">График</span>
              </div>
              <p className="text-[10px] sm:text-xs text-dark/75 leading-snug">{doctor.time}</p>
            </div>

            {/* Stazh + CTA */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <p className="text-[9px] text-dark/40 uppercase tracking-wider font-display">Стаж</p>
                <p className="text-sm font-display font-extrabold text-gold">{doctor.exp}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); openBook(); }}
                className="px-3 sm:px-4 py-2 bg-gold text-white font-display font-semibold text-[10px] sm:text-[11px] rounded tracking-wide hover:bg-gold-dark transition-colors"
              >
                Записаться
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// carousel — горизонтальная лента для главной; без него — сетка
// для страницы «Врачи», где нужно видеть весь состав сразу.
export default function SpecialistsSection({ limit, carousel = false }) {
  const list = limit ? SPECIALISTS.slice(0, limit) : SPECIALISTS;
  const [track, setTrack] = useState(null);

  // Листаем ровно на одну карточку — её ширина на телефоне и десктопе разная
  const scroll = (dir) => {
    const card = track?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-20 bg-ink-4">
      <div className="container">
        <div className="flex items-end justify-between mb-4">
          <div>
            <span className="section-label">Наша команда</span>
            <h2 className="section-title">Врачи клиники</h2>
            <div className="gold-bar" />
          </div>
          {carousel && (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex gap-2">
                <button onClick={() => scroll(-1)} aria-label="Предыдущий врач"
                  className="w-9 h-9 rounded-full border border-ink-6 flex items-center justify-center text-dark/40 hover:border-gold hover:text-gold transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6"/></svg>
                </button>
                <button onClick={() => scroll(1)} aria-label="Следующий врач"
                  className="w-9 h-9 rounded-full border border-ink-6 flex items-center justify-center text-dark/40 hover:border-gold hover:text-gold transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9,18 15,12 9,6"/></svg>
                </button>
              </div>
              <Link href="/spetsialisty" className="text-xs font-display font-semibold text-gold/60 hover:text-gold uppercase tracking-wider transition-colors">
                Все врачи →
              </Link>
            </div>
          )}
        </div>

        <p className="text-sm text-dark/55 max-w-xl mb-6 sm:mb-10 hidden sm:block">
          Наведите на карточку, чтобы узнать об образовании и расписании врача
        </p>
        <p className="text-sm text-dark/55 max-w-xl mb-6 sm:hidden">
          {carousel ? 'Листайте вправо и нажмите на карточку' : 'Нажмите на карточку'}, чтобы узнать об образовании и расписании врача
        </p>

        {carousel ? (
          // py-4/-my-4 — запас по высоте: при перевороте карточка в перспективе
          // слегка «вырастает», и без него контейнер прокрутки обрезал бы её края
          <div ref={setTrack}
            className="flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth py-4 -my-4"
            style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
            {list.map((s) => (
              <div key={s.name} className="flex-shrink-0 w-[72vw] sm:w-[240px] lg:w-[264px] snap-start">
                <DoctorCard doctor={s} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {list.map((s) => <DoctorCard key={s.name} doctor={s} />)}
          </div>
        )}

        {!carousel && limit && SPECIALISTS.length > limit && (
          <div className="mt-8 sm:mt-10 text-center">
            <Link href="/spetsialisty" className="btn-outline px-8 py-3">Все врачи</Link>
          </div>
        )}
      </div>
    </section>
  );
}
