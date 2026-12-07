'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { NAV, SITE } from '@/lib/data';
import { useModal } from '@/lib/modal-context';

export default function Header() {
  const { openAsk, openBook } = useModal();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [mobileExp, setMobileExp] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-[0_4px_24px_rgba(0,0,0,.6)]' : ''}`}>

      {/* ── Top bar ── */}
      <div className="bg-ink-3 border-b border-ink-6">
        <div className="container flex justify-between items-center gap-y-1 py-1.5">
          {/* Address + hours — hidden on mobile */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-dark/55">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5f6d75" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span>{SITE.addresses.join(' · ')} · {SITE.hours}</span>
          </div>
          {/* Phone only — mobile */}
          <div className="sm:hidden">
            {SITE.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\D/g,'')}`}
                className="font-display font-bold text-xs text-gold">
                {p}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {SITE.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\D/g,'')}`}
                className="hidden sm:block font-display font-bold text-xs text-gold hover:text-gold-dark transition-colors">
                {p}
              </a>
            ))}
            <button onClick={openAsk}
              className="hidden sm:block px-3 py-1 text-[11px] border border-dark/20 text-dark/60 font-display font-semibold tracking-wide rounded hover:border-gold hover:text-gold transition-all duration-150">
              Задать вопрос
            </button>
            <button onClick={openBook}
              className="px-3 py-1 text-[11px] bg-gold text-white font-display font-semibold tracking-wide rounded hover:bg-gold-dark transition-colors">
              Записаться
            </button>
          </div>
        </div>
      </div>

      {/* ── Logo + Nav ── */}
      <div className="bg-ink border-b border-ink-5">
        <div className="container flex items-center justify-between h-[62px]">

          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="relative h-[42px] w-[38px] shrink-0 sm:h-[46px] sm:w-[42px]">
              <Image src="/logo-rz.png" alt="" fill sizes="42px" className="object-contain object-left" />
            </div>
            <div className="font-display leading-tight text-dark">
              <div className="text-[11px] font-semibold tracking-[0.08em] sm:text-[15px]">СТОМАТОЛОГИЯ</div>
              <div className="mt-1 text-[11px] font-bold tracking-wide sm:text-[15px]">РАМАЗАНОВОЙ ЗУЛЬФИИ</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center">
            {NAV.map((item) => (
              <NavItem key={item.href} item={item} active={isActive(pathname, item.href)} />
            ))}
          </nav>

          {/* Burger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-gold" aria-label="Меню">
            {menuOpen
              ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            }
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div className="lg:hidden bg-ink-4 border-b-2 border-gold px-5 pb-4 max-h-[80vh] overflow-y-auto">
          {NAV.map((item) => (
            <div key={item.href}>
              <div className="flex items-center justify-between">
                <Link href={item.href} onClick={() => setMenuOpen(false)}
                  className="block py-2.5 border-b border-ink-6 font-display font-semibold text-[13px] text-gold uppercase tracking-wide flex-1">
                  {item.label}
                </Link>
                {item.sub && (
                  <button onClick={() => setMobileExp(!mobileExp)} className="pl-2 py-2.5 text-gold/60">
                    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points={mobileExp ? '2,8 6,4 10,8' : '2,4 6,8 10,4'} />
                    </svg>
                  </button>
                )}
              </div>
              {item.sub && mobileExp && item.sub.map((s) => (
                <Link key={s.href} href={s.href} onClick={() => setMenuOpen(false)}
                  className="block py-2 pl-4 border-b border-ink-6 text-[13px] text-dark/50 hover:text-gold transition-colors">
                  {s.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex gap-2 mt-4">
            <button onClick={() => { openBook(); setMenuOpen(false); }} className="btn-gold text-xs px-4 py-2">Онлайн-запись</button>
            <button onClick={() => { openAsk(); setMenuOpen(false); }} className="btn-outline text-xs px-4 py-2">Задать вопрос</button>
          </div>
        </div>
      )}

      {!menuOpen && /^\/uslugi\/[^/]+\/?$/.test(pathname) && (
        <div className="border-b border-ink-6 bg-ink-2">
          <div className="container">
            <Link href="/uslugi"
              className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-dark hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5m7 7-7-7 7-7" />
              </svg>
              Назад к услугам
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeDown {
          from { opacity:0; transform:translateY(-5px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </header>
  );
}

// Для главной нужна точная проверка: любой путь начинается с '/',
// и через startsWith «Главная» подсвечивалась бы на каждой странице.
function isActive(pathname, href) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

function NavItem({ item, active }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}>
      <Link href={item.href}
        className={`flex items-center gap-1 px-3 h-[62px] font-display font-semibold text-[11px] uppercase tracking-wider whitespace-nowrap border-b-2 transition-all duration-150
          ${active
            ? 'text-gold border-gold'
            : 'text-dark/65 border-transparent hover:text-gold hover:border-gold/50'}`}>
        {item.label}
        {item.sub && (
          <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2">
            <polyline points="2,4 6,8 10,4" />
          </svg>
        )}
      </Link>
      {item.sub && open && (
        <div className="absolute top-full left-0 bg-ink-2 border-t-2 border-gold shadow-[0_12px_36px_rgba(0,0,0,.6)] min-w-[260px] z-50"
          style={{ animation: 'fadeDown .18s ease both' }}>
          {item.sub.map((s) => (
            <Link key={s.href} href={s.href}
              className="block px-5 py-2.5 text-[13px] text-dark/65 border-b border-ink-6 font-sans hover:text-gold hover:bg-gold/5 transition-colors">
              {s.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
