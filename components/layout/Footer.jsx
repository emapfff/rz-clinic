'use client';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, FOOTER_LINKS } from '@/lib/data';
import { useModal } from '@/lib/modal-context';

export default function Footer() {
  const { openAsk, openBook } = useModal();
  return (
    <footer className="bg-ink-3 border-t border-ink-6">
      <div className="container pt-12 pb-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 pb-10 border-b border-ink-6">

          {/* Brand */}
          <div>
            <Link href="/" className="block mb-5">
              <div className="relative h-[52px] w-[46px]">
                <Image src="/logo-rz.png" alt="Стоматологическая клиника Рамазановой Зульфии" fill className="object-contain object-left" />
              </div>
            </Link>
            <div className="text-sm text-dark/55 leading-7 mb-4">
              <div>{SITE.addresses[0]}</div>
              <div>{SITE.hours}</div>
            </div>
            <div className="mb-5 space-y-1">
              {SITE.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\D/g,'')}`}
                  className="block font-display font-bold text-sm text-dark/80 hover:text-gold transition-colors">
                  {p}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={openBook} className="btn-gold text-xs px-4 py-2">Онлайн-запись</button>
              <button onClick={openAsk}  className="btn-outline text-xs px-4 py-2">Задать вопрос</button>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="font-display font-bold text-[11px] text-gold uppercase tracking-widest mb-5">Навигация</div>
            <div className="space-y-2">
              {FOOTER_LINKS.map((l) => (
                <Link key={l.href} href={l.href}
                  className="block text-sm text-dark/55 hover:text-gold transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div>
            <div className="font-display font-bold text-[11px] text-gold uppercase tracking-widest mb-5">Контакты</div>
            <div className="space-y-3 text-sm text-dark/55 mb-6">
              <div>
                <span className="block text-gold/60 text-[11px] uppercase tracking-wider font-display font-semibold mb-0.5">E-mail</span>
                <a href={`mailto:${SITE.email}`} className="hover:text-gold transition-colors">{SITE.email}</a>
              </div>
              <div>
                <span className="block text-gold/60 text-[11px] uppercase tracking-wider font-display font-semibold mb-0.5">WhatsApp</span>
                <a href={SITE.whatsapp} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#25d366] hover:underline">
                  <svg width="14" height="14" viewBox="0 0 32 32" fill="#25d366">
                    <path d="M16 3C8.82 3 3 8.82 3 16c0 2.47.67 4.78 1.83 6.77L3 29l6.43-1.79A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm6.45 18.16c-.27.75-1.57 1.44-2.15 1.5-.57.06-1.1.26-3.71-.77-3.12-1.24-5.1-4.44-5.26-4.65-.16-.21-1.3-1.73-1.3-3.3s.82-2.34 1.11-2.66c.29-.32.64-.4.85-.4l.61.01c.19 0 .46-.07.72.55l1.04 2.53c.09.22.04.47-.13.67l-.55.7c-.16.2-.34.41-.15.8.19.39.86 1.41 1.85 2.29 1.27 1.13 2.34 1.48 2.73 1.65.39.17.62.14.85-.08l.62-.73c.22-.26.44-.22.74-.13l2.32.92c.27.11.44.16.5.26.06.1.06.56-.2 1.31z"/>
                  </svg>
                  Написать нам
                </a>
              </div>
              <div>
                <span className="block text-gold/60 text-[11px] uppercase tracking-wider font-display font-semibold mb-0.5">Instagram*</span>
                <a href={SITE.instagram} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 text-pink-400 hover:underline">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="#f472b6" stroke="none"/>
                  </svg>
                  @rz_clinic30
                </a>
              </div>
            </div>
            <div className="space-y-1">
              <Link href="/o-nas/dokumenty" className="block text-[12px] text-dark/50 hover:text-gold/70 transition-colors">Документы</Link>
              <Link href="/politika" className="block text-[12px] text-dark/50 hover:text-gold/70 transition-colors">Политика конфиденциальности</Link>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-3 pb-1 text-[10px] text-dark/25 leading-relaxed">
          * Instagram признан экстремистской организацией и запрещён на территории Российской Федерации.
        </div>

        {/* Copyright */}
        <div className="py-4 flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-1 sm:gap-2 text-xs text-dark/25">
          <span>© Стоматология доктора Рамазановой Зульфии {new Date().getFullYear()}. Все права защищены.</span>
          <span>г. Астрахань — стоматологическая клиника</span>
        </div>
      </div>
    </footer>
  );
}
