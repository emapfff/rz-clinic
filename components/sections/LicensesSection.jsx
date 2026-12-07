'use client';
import { useState } from 'react';

const CERTS = [
  {
    src:   '/docs/certs/svidetelstvo-fns.jpg',
    label: 'Свидетельство ФНС',
    desc:  'Постановка на учёт в налоговом органе. ИНН/КПП.',
  },
  {
    src:   '/docs/certs/san-zaklyuchenie.jpg',
    label: 'Санитарно-эпидемиологическое заключение',
    desc:  'Роспотребнадзор № 30.АЦ.02.000.М.000615.12.23 от 15.12.2023 г.',
  },
  {
    src:   '/docs/certs/san-prilozhenie.jpg',
    label: 'Приложение к СЭЗ',
    desc:  'Перечень видов деятельности. Роспотребнадзор № 0240572.',
  },
];

function PdfCard({ label, url }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a href={url} target="_blank" rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-flex items-center gap-4 px-6 py-5 rounded-xl border transition-all duration-200
        ${hovered
          ? 'border-gold shadow-[0_8px_24px_rgba(95,109,117,.18)] -translate-y-0.5 bg-ink-2'
          : 'border-ink-6 bg-ink-2'}`}>
      <div className="shrink-0 w-11 h-11 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 36 36" fill="none">
          <rect x="5" y="1" width="22" height="30" rx="2" fill="#5f6d75" opacity=".15"/>
          <rect x="5" y="1" width="22" height="30" rx="2" stroke="#5f6d75" strokeWidth="1.5"/>
          <path d="M5 8h22" stroke="#5f6d75" strokeWidth="1" opacity=".4"/>
          <line x1="10" y1="14" x2="22" y2="14" stroke="#5f6d75" strokeWidth="1.5"/>
          <line x1="10" y1="19" x2="22" y2="19" stroke="#5f6d75" strokeWidth="1.5"/>
          <line x1="10" y1="24" x2="18" y2="24" stroke="#5f6d75" strokeWidth="1.5"/>
          <path d="M27 22v10l3-3 3 3V22h-6z" fill="#5f6d75" opacity=".7"/>
        </svg>
      </div>
      <div className="flex-1">
        <div className="text-sm font-display font-semibold text-dark/80">{label}</div>
        <div className="text-xs text-dark/40 mt-0.5">PDF — нажмите, чтобы открыть</div>
      </div>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" className={`shrink-0 transition-colors ${hovered ? 'text-gold' : 'text-dark/25'}`}>
        <path d="M7 17L17 7M17 7H7M17 7v10"/>
      </svg>
    </a>
  );
}

function CertCard({ src, label, desc }) {
  return (
    <a href={src} target="_blank" rel="noreferrer"
      className="group bg-ink-2 border border-ink-6 rounded-xl overflow-hidden hover:border-gold/40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(95,109,117,.12)]">
      <div className="overflow-hidden bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label}
          className="w-full h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="px-4 py-3 border-t border-ink-6">
        <div className="font-display font-semibold text-sm text-dark/80 group-hover:text-gold transition-colors mb-0.5">
          {label}
        </div>
        <div className="text-xs text-dark/40 leading-relaxed">{desc}</div>
      </div>
    </a>
  );
}

export default function LicensesSection() {
  return (
    <section className="py-16 bg-ink-4 border-t border-ink-6">
      <div className="container">
        <h2 className="section-title mb-2">Лицензии и сертификаты</h2>
        <div className="gold-bar" />

        {/* PDF-документы */}
        <div className="mt-8 flex flex-col gap-3 max-w-xl">
          <PdfCard
            label="Лицензия на медицинскую деятельность"
            url="/docs/лицензия.pdf"
          />
        </div>

        {/* Фото документов */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTS.map((c) => (
            <CertCard key={c.src} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
