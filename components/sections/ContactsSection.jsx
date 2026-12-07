import { SITE } from '@/lib/data';

export default function ContactsSection() {
  return (
    <section className="py-16 bg-ink border-t border-ink-6">
      <div className="container">
        <h2 className="section-title mb-2">Контакты</h2>
        <div className="gold-bar" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mt-8">

          {/* Info */}
          <div className="space-y-6">
            <ContactRow icon={LocationIcon} label="Адреса клиники">
              <p className="text-sm text-dark/65">{SITE.addresses[0]}</p>
              <p className="text-xs text-dark/50">{SITE.hours}</p>
            </ContactRow>
            <ContactRow icon={MailIcon} label="E-mail">
              <a href={`mailto:${SITE.email}`} className="text-sm text-gold hover:underline">{SITE.email}</a>
            </ContactRow>
            <ContactRow icon={InstagramIcon} label="Instagram*">
              <a href={SITE.instagram} target="_blank" rel="noreferrer"
                className="text-sm text-pink-400 hover:underline">@rz_clinic30</a>
              <p className="text-[10px] text-dark/30 mt-1 leading-relaxed max-w-xs">
                * Признан экстремистской организацией и запрещён на территории РФ.
              </p>
            </ContactRow>
            <ContactRow icon={PhoneIcon} label="Телефоны">
              {SITE.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\D/g,'')}`}
                  className="block font-display font-bold text-sm text-dark hover:text-gold transition-colors">
                  {p}
                </a>
              ))}
            </ContactRow>
          </div>

          {/* Map */}
          <div className="rounded-lg overflow-hidden border border-ink-6">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=48.0499%2C46.3569&z=17&l=map&pt=48.0499%2C46.3569%2Cpm2rdl&text=Астрахань%2C+ул.+Савушкина%2C+д.+27"
              width="100%" height="300" title="Стоматология доктора Рамазановой Зульфии на карте"
              style={{ border: 'none', display: 'block' }} loading="lazy"
              allowFullScreen />
            <div className="bg-ink-2 border-t border-ink-6 px-4 py-2.5 flex flex-wrap gap-4">
              <a href="https://yandex.ru/maps/?text=Астрахань%2C+ул.+Савушкина%2C+д.+27" target="_blank" rel="noreferrer"
                className="text-xs font-display font-semibold text-gold/70 hover:text-gold transition-colors">
                ► {SITE.addresses[0]}
              </a>
              <a href="https://2gis.ru/astrakhan/search/ул.+Савушкина+27" target="_blank" rel="noreferrer"
                className="text-xs font-display font-semibold text-dark/40 hover:text-gold transition-colors">
                Открыть в 2ГИС
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-ink-4 border border-ink-6 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon />
      </div>
      <div>
        <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-gold mb-1.5">{label}</div>
        <div className="space-y-0.5">{children}</div>
      </div>
    </div>
  );
}
const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5f6d75" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const MailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5f6d75" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="#f472b6" stroke="none"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5f6d75" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l1.27-.89a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
