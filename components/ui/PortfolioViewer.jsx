'use client';
import { useState } from 'react';
import { useModal } from '@/lib/modal-context';

export default function PortfolioViewer({ item }) {
  const { openBook } = useModal();
  const hasPair = item.before && item.after;
  const [active, setActive] = useState('after'); // 'before' | 'after' | 'split'

  if (!hasPair) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="rounded-xl overflow-hidden border border-ink-6 shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.title} className="w-full h-auto" />
        </div>
        <div className="mt-6 text-center">
          <button onClick={openBook} className="btn-gold px-8 py-3">
            Записаться на приём
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">

      {/* Toggle bar */}
      <div className="flex justify-center mb-5">
        <div className="inline-flex rounded-lg border border-ink-6 bg-ink-2 p-1 gap-1">
          {[
            { key: 'before', label: 'ДО' },
            { key: 'split',  label: 'ДО / ПОСЛЕ' },
            { key: 'after',  label: 'ПОСЛЕ' },
          ].map(({ key, label }) => (
            <button key={key} onClick={() => setActive(key)}
              className={`px-4 py-2 rounded-md text-xs font-display font-bold tracking-wider transition-all duration-150
                ${active === key
                  ? 'bg-gold text-white shadow-sm'
                  : 'text-dark/50 hover:text-dark/80'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Viewer */}
      <div className="rounded-xl overflow-hidden border border-ink-6 shadow-lg bg-ink-3">

        {/* Split view */}
        {active === 'split' && (
          <div className="relative flex" style={{ aspectRatio: '16/9' }}>
            <div className="relative w-1/2 overflow-hidden border-r border-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.before} alt="До"
                className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent pt-8 pb-3 px-4">
                <span className="text-sm font-display font-bold text-white/90 tracking-wider">ДО</span>
              </div>
            </div>
            <div className="relative w-1/2 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.after} alt="После"
                className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent pt-8 pb-3 px-4 text-right">
                <span className="text-sm font-display font-bold text-white tracking-wider">ПОСЛЕ</span>
              </div>
            </div>
            {/* Divider */}
            <div className="absolute inset-y-0 left-1/2 flex items-center pointer-events-none">
              <div className="w-px h-full bg-white/25" />
              <div className="absolute w-7 h-7 rounded-full bg-ink-2 border border-white/30
                flex items-center justify-center -translate-x-1/2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" className="text-gold">
                  <polyline points="15,18 9,12 15,6"/>
                </svg>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" className="text-gold -ml-1">
                  <polyline points="9,18 15,12 9,6"/>
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* Single photo */}
        {active !== 'split' && (
          <div className="relative" style={{ aspectRatio: '16/9' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={active}
              src={active === 'before' ? item.before : item.after}
              alt={active === 'before' ? 'До' : 'После'}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/55 to-transparent pt-10 pb-4 px-5">
              <span className="text-base font-display font-bold text-white tracking-wider">
                {active === 'before' ? 'ДО' : 'ПОСЛЕ'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button onClick={openBook} className="btn-gold px-8 py-3 w-full sm:w-auto">
          Записаться на приём
        </button>
        <a href="/uslugi/hirurgiya"
          className="btn-outline px-8 py-3 text-sm w-full sm:w-auto text-center">
          Узнать об имплантации
        </a>
      </div>
    </div>
  );
}
