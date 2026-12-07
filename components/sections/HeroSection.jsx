'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HERO_SLIDES } from '@/lib/data';
import { useModal } from '@/lib/modal-context';

// На мобильных маска плавно открывает фон слайда у нижнего края фото.
const SHADE_DESKTOP = 'linear-gradient(to right, #161d21 0%, rgba(22,29,33,.55) 32%, rgba(22,29,33,0) 70%)';

// Неразрывные пробелы в ценах: иначе «от 30 000 ₽» переносится как «от 30 / 000 ₽»
const nbsp = (s) => s
  .replace(/(\d) (?=\d)/g, '$1\u00A0')
  .replace(/ ₽/g, '\u00A0₽')
  .replace(/(^|\s)(от|до) (?=\d)/g, '$1$2\u00A0');

const slides = [{ promotion: true }, ...HERO_SLIDES];

function BracesPromotion({ onBook }) {
  return (
    <div className="container relative z-10 pb-[4.5rem] pt-4 sm:pt-6">
      <Image
        src="/promotions/braces-installments.jpg"
        alt="Брекеты в рассрочку на 6 месяцев за 18 500 ₽ в месяц. Имеются противопоказания. Необходима консультация специалиста."
        width={1280}
        height={720}
        priority
        unoptimized
        className="mx-auto block h-auto w-full max-w-[880px] rounded-xl"
      />
      <div className="mt-4 flex justify-center">
        <button type="button" onClick={onBook} className="btn-gold px-6 py-3 text-sm">
          Записаться на приём
        </button>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { openBook } = useModal();
  const [cur, setCur] = useState(0);

  const dragStart = useRef(null);
  const go = useCallback((idx) => setCur(idx), []);

  const move = (direction) => {
    setCur((index) => (index + direction + slides.length) % slides.length);
  };

  const startDrag = (event) => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button, a')) return;
    dragStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  };

  const endDrag = (event) => {
    const start = dragStart.current;
    if (start?.id !== event.pointerId) return;
    dragStart.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      move(dx < 0 ? 1 : -1);
    }
  };

  useEffect(() => {
    if (cur === 0) return;
    const t = setInterval(() => go((cur + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [cur, go]);

  const slide = slides[cur];

  return (
    <section
      className="relative touch-pan-y overflow-hidden bg-[#161d21]"
      onPointerDown={startDrag}
      onPointerUp={endDrag}
      onPointerCancel={() => { dragStart.current = null; }}
      onPointerLeave={() => { dragStart.current = null; }}
      onDragStart={(event) => event.preventDefault()}
    >

      <h1 className="sr-only">Стоматология доктора Рамазановой Зульфии · Астрахань</h1>

      {/* Фоновые слои: градиент + фото, переключаются плавным затуханием */}
      {slides.map((s, i) => !s.promotion && (
        <div key={i}
          aria-hidden={i !== cur}
          className={`absolute inset-0 transition-opacity duration-700 bg-gradient-to-br ${s.grad}`}
          style={{ opacity: i === cur ? 1 : 0 }}>
          {s.image && (
            <div className="absolute inset-x-0 top-0 h-[62%] md:inset-y-0 md:left-auto md:h-auto md:w-1/2 [mask-image:linear-gradient(to_bottom,black_30%,transparent_88%)] md:[mask-image:none]">
              <Image
                src={s.image}
                alt={s.imageAlt || ''}
                fill
                priority={i === 1}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: s.imagePos || 'center' }}
              />
              <div className="absolute inset-0 hidden md:block" style={{ background: SHADE_DESKTOP }} />
            </div>
          )}
        </div>
      ))}

      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'400\' height=\'400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\'/%3E%3C/filter%3E%3Crect width=\'400\' height=\'400\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")' }} />

      {/* Content */}
      {slide.promotion ? <BracesPromotion onBook={openBook} /> : (
      <div className="container relative z-10 flex flex-col justify-end md:justify-center min-h-[540px] md:min-h-[560px] lg:min-h-[640px]">
        <div className="max-w-xl pt-44 pb-14 md:py-16">
          <h2 key={cur}
            className="font-display font-extrabold text-white leading-tight mb-3 sm:mb-4"
            style={{ fontSize: 'clamp(26px, 4.2vw, 56px)', animation: 'modalIn .5s ease both' }}>
            {nbsp(slide.title)}
          </h2>
          <ul key={`pts-${cur}`} className="space-y-1.5 mb-6 sm:mb-8"
            style={{ animation: 'modalIn .65s ease both' }}>
            {slide.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed sm:text-[15px] text-white/85">
                <span className="text-gold flex-shrink-0">✓</span>
                <span className="min-w-0">{nbsp(p)}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 sm:gap-3" style={{ animation: 'modalIn .7s ease both' }}>
            <Link href={slide.href} className="btn-gold text-xs sm:text-sm px-5 sm:px-7 py-3 sm:py-3.5">{slide.cta}</Link>
            <button onClick={openBook} className="btn-outline text-xs sm:text-sm px-5 sm:px-7 py-3 sm:py-3.5">Записаться на приём</button>
          </div>
          {/* Предупреждение для медицинских услуг с ценами (ст. 24 ФЗ «О рекламе») */}
          <p className="mt-4 text-[10px] sm:text-[11px] text-white/35 uppercase tracking-wider">
            Имеются противопоказания. Необходима консультация специалиста
          </p>
        </div>
      </div>

      )}

      {/* Dots */}
      <div className={`absolute left-1/2 -translate-x-1/2 flex gap-2 z-10 ${slide.promotion ? 'bottom-[30px]' : 'bottom-4 sm:bottom-6'}`}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => go(i)}
            aria-label={i === 0 ? 'Акция на брекеты' : `Слайд ${i + 1}`}
            aria-current={i === cur ? 'true' : undefined}
            className={`rounded-full transition-all duration-300 ${i === cur
              ? 'w-6 sm:w-7 h-2 bg-gold'
              : 'w-2 h-2 bg-white/25 hover:bg-gold/50'}`} />
        ))}
      </div>

      {/* Prev/Next */}
      <button type="button" onClick={() => move(-1)}
        aria-label="Предыдущий слайд"
        className={`absolute left-4 z-10 w-11 h-11 rounded-full border border-white/35 flex items-center justify-center text-white/90 hover:border-gold hover:text-gold transition-colors duration-150 ${slide.promotion ? 'bottom-3' : 'bottom-2 md:bottom-auto md:top-1/2 md:-translate-y-1/2'}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6"/></svg>
      </button>
      <button type="button" onClick={() => move(1)}
        aria-label="Следующий слайд"
        className={`absolute right-4 z-10 w-11 h-11 rounded-full border border-white/35 flex items-center justify-center text-white/90 hover:border-gold hover:text-gold transition-colors duration-150 ${slide.promotion ? 'bottom-3' : 'bottom-2 md:bottom-auto md:top-1/2 md:-translate-y-1/2'}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9,18 15,12 9,6"/></svg>
      </button>
    </section>
  );
}
