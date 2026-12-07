'use client';
import { useState } from 'react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import AppointmentSection from '@/components/sections/AppointmentSection';
import { PRICES } from '@/lib/data';

const TABS = Object.keys(PRICES);

export default function PricesPage() {
  const [active, setActive] = useState(TABS[0]);
  const rows = PRICES[active];

  return (
    <>
      <Breadcrumb items={[{ label: 'Цены', href: '/tseny' }]} />
      <div className="bg-ink py-12">
        <div className="container">
          <h1 className="font-display font-extrabold text-dark mb-3" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>Цены</h1>
          <div className="gold-bar" />
          <p className="text-sm text-dark/60 max-w-xl mt-2">
            Актуальный прайс-лист клиники. Точную стоимость лечения уточняйте на консультации.
          </p>
        </div>
      </div>

      <section className="py-12 bg-ink-4 min-h-screen">
        <div className="container">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {TABS.map((tab) => (
              <button key={tab} onClick={() => setActive(tab)}
                className={`px-4 py-2 text-xs font-display font-semibold rounded tracking-wide transition-all duration-150
                  ${active === tab
                    ? 'bg-gold text-white'
                    : 'border border-ink-6 text-dark/60 hover:border-gold/50 hover:text-gold/70'}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="bg-ink-2 border border-ink-6 rounded-lg overflow-hidden">
            <div className="px-4 sm:px-5 py-3 border-b border-ink-6 bg-ink-3 flex items-center gap-2">
              <span className="font-display font-bold text-dark text-sm">{active}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px]">
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={i}
                      className={`border-b border-ink-6 last:border-0 hover:bg-gold/5 transition-colors group
                        ${i % 2 === 0 ? '' : 'bg-ink-3/30'}`}>
                      <td className="px-4 sm:px-5 py-3 sm:py-3.5 text-sm text-dark/60 group-hover:text-dark/80 transition-colors">
                        {row.name}
                      </td>
                      <td className="px-4 sm:px-5 py-3 sm:py-3.5 text-sm font-display font-semibold text-gold text-right whitespace-nowrap">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-6 text-xs text-dark/30">
            * Цены носят информационный характер. Окончательная стоимость определяется после осмотра врача.
            Предложение не является публичной офертой.
          </p>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
