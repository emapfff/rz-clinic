import Breadcrumb from '@/components/layout/Breadcrumb';
import { SITE } from '@/lib/data';

export const metadata = {
  alternates: { canonical: '/o-nas/dokumenty' },
  title: 'Документы',
  description: 'Реквизиты, лицензии и сертификаты стоматологии доктора Рамазановой Зульфии.',
};

const REQUISITES = [
  { label: 'Полное наименование', value: SITE.legalName },
  { label: 'ИНН',                value: SITE.inn },
  { label: 'ОГРН',               value: SITE.ogrn },
  { label: 'КПП',                value: SITE.kpp },
  { label: 'ОКВЭД',              value: SITE.okved },
  { label: 'Дата регистрации',   value: SITE.regDate },
  { label: 'Юридический адрес',  value: SITE.legalAddr },
  { label: 'Генеральный директор', value: SITE.director },
  { label: 'Лицензия выдана',    value: SITE.licenseDate },
];

const DOCS = [
  {
    tag: 'PDF',
    title: 'Выписка из ЕГРЮЛ',
    desc: `Выписка о государственной регистрации юридического лица. ОГРН ${SITE.ogrn}`,
    href: '/docs/vypiska.pdf',
    download: true,
  },
];

const CERTS = [
  {
    src:   '/docs/certs/svidetelstvo-fns.jpg',
    title: 'Свидетельство ФНС',
    desc:  'Свидетельство о постановке на учёт в налоговом органе. ИНН/КПП.',
  },
  {
    src:   '/docs/certs/san-zaklyuchenie.jpg',
    title: 'Санитарно-эпидемиологическое заключение',
    desc:  'Заключение Роспотребнадзора № 30.АЦ.02.000.М.000615.12.23 от 15.12.2023 г.',
  },
  {
    src:   '/docs/certs/san-prilozhenie.jpg',
    title: 'Приложение к СЭЗ',
    desc:  'Приложение к санитарно-эпидемиологическому заключению Роспотребнадзора. № 0240572.',
  },
];

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7,10 12,15 17,10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}

export default function DocumentsPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'О нас', href: '/o-nas' }, { label: 'Документы', href: '/o-nas/dokumenty' }]} />
      <div className="bg-ink py-12">
        <div className="container">
          <h1 className="font-display font-extrabold text-dark mb-3" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            Документы
          </h1>
          <div className="gold-bar" />
        </div>
      </div>

      <section className="py-12 bg-ink-4">
        <div className="container space-y-14">

          {/* ── Реквизиты ── */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-gold rounded-full" />
              <h2 className="font-display font-bold text-dark text-xl">Юридические реквизиты</h2>
            </div>
            <div className="bg-ink-2 border border-ink-6 rounded-xl overflow-hidden">
              {REQUISITES.map((r, i) => (
                <div key={i}
                  className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0 px-5 py-3.5
                    ${i < REQUISITES.length - 1 ? 'border-b border-ink-6' : ''}
                    ${i % 2 === 0 ? '' : 'bg-ink-3/40'}`}>
                  <span className="sm:w-52 text-xs font-display font-semibold text-gold/70 uppercase tracking-wider flex-shrink-0">
                    {r.label}
                  </span>
                  <span className="text-sm text-dark/80 font-sans">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Файлы для скачивания ── */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-gold rounded-full" />
              <h2 className="font-display font-bold text-dark text-xl">Документы клиники</h2>
            </div>
            <div className="space-y-3">
              {DOCS.map((d, i) => (
                <div key={i}
                  className="bg-ink-2 border border-ink-6 rounded-lg px-5 py-4 flex items-start gap-4 hover:border-gold/30 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-ink-3 border border-ink-6 flex items-center justify-center flex-shrink-0 text-xs font-display font-bold text-gold/60">
                    {d.tag}
                  </div>
                  <div className="flex-1">
                    <div className="font-display font-semibold text-sm text-dark/80 group-hover:text-dark transition-colors">
                      {d.title}
                    </div>
                    <div className="text-xs text-dark/55 mt-0.5">{d.desc}</div>
                  </div>
                  <a href={d.href} target="_blank" rel="noreferrer"
                    className="text-xs text-gold/60 hover:text-gold flex items-center gap-1 transition-colors flex-shrink-0">
                    <DownloadIcon />
                    Скачать
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* ── Сертификаты и лицензии ── */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-gold rounded-full" />
              <h2 className="font-display font-bold text-dark text-xl">Сертификаты и лицензии</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CERTS.map((c) => (
                <a key={c.src} href={c.src} target="_blank" rel="noreferrer"
                  className="group bg-ink-2 border border-ink-6 rounded-xl overflow-hidden hover:border-gold/40 transition-colors">
                  <div className="relative overflow-hidden bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.src}
                      alt={c.title}
                      className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                      <span className="text-white text-xs font-display font-semibold tracking-wide">
                        Открыть полностью
                      </span>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-ink-6">
                    <div className="font-display font-semibold text-sm text-dark/80 group-hover:text-gold transition-colors mb-0.5">
                      {c.title}
                    </div>
                    <div className="text-xs text-dark/45 leading-relaxed">{c.desc}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
