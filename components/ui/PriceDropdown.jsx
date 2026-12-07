'use client';
import { useState } from 'react';

export default function PriceDropdown({ title, items = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-ink-2 border border-ink-6 rounded-lg overflow-hidden">
      {/* Header / toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-ink-3/40 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-gold text-lg">₽</span>
          <span className="font-display font-bold text-dark text-base">{title}</span>
          <span className="text-xs text-dark/45 font-sans">{items.length} позиций</span>
        </div>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"
          className={`text-gold/60 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Price rows */}
      {open && (
        <div className="border-t border-ink-6">
          {items.map((item, i) => (
            <div
              key={i}
              className={`flex items-center justify-between gap-4 px-6 py-3 text-sm
                ${i < items.length - 1 ? 'border-b border-ink-6/60' : ''}
                ${i % 2 === 0 ? '' : 'bg-ink-3/30'}`}
            >
              <span className="text-dark/70 leading-snug flex-1">{item.name}</span>
              <span className="font-display font-semibold text-gold whitespace-nowrap flex-shrink-0">
                {item.price}
              </span>
            </div>
          ))}
          <div className="px-6 py-3 bg-ink-3/20 border-t border-ink-6">
            <p className="text-xs text-dark/45">
              Точная стоимость определяется на консультации. Цены указаны в рублях и включают НДС.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
