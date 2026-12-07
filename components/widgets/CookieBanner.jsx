'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  // На сервере localStorage недоступен, поэтому первый рендер всегда без баннера —
  // иначе серверная и клиентская разметка разойдутся (hydration error).
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('cookieOk')) setVisible(true);
  }, []);

  if (!visible) return null;
  return (
    <div className="pointer-events-auto w-full max-w-xl rounded-xl border border-ink-6 bg-white shadow-lg
      flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4
      p-4 text-sm leading-relaxed text-dark font-sans">
      <span>Мы используем файлы cookie для улучшения работы сайта.&nbsp;
        <Link href="/politika" className="text-dark underline underline-offset-2">Подробнее</Link>
      </span>
      <button
        type="button"
        onClick={() => { localStorage.setItem('cookieOk', '1'); setVisible(false); }}
        className="btn-dark min-h-11 w-full shrink-0 whitespace-nowrap sm:w-auto">
        Понятно
      </button>
    </div>
  );
}
