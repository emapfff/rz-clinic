import { STATS } from '@/lib/data';

const PARAGRAPHS = [
  <><strong className="text-dark">Мы создаём улыбки, которые меняют жизни людей.</strong> Мы подарим вам безопасность и комфорт, гарантию на свои работы, составление подробного плана лечения с фиксированной стоимостью до начала процедур.</>,
  'Современные методы анестезии обеспечат вам безболезненное лечение. Узкопрофильные квалифицированные врачи постоянно совершенствуют навыки и используют проверенные протоколы, обеспечивая точность лечения в каждой клинической ситуации.',
  <><strong className="text-dark">Строгое соблюдение стандартов стерилизации</strong> обеспечит вашу безопасность. Напоминания о визитах, бесплатные консультации и профилактические осмотры — всё это доступно в нашей клинике.</>,
  'Работа в выходные дни и вечернее время для занятых людей — мы знаем, как ценно ваше время.',
  <><strong className="text-dark">Нам доверяют тысячи пациентов</strong>, рекомендуя нас своим родным и близким. Ждём вас за улыбкой мечты.</>,
];

function TeamPhoto() {
  const [patientStat] = STATS;
  return (
    <div className="relative">
      {/* Decorative offset border */}
      <div className="absolute -top-3 -left-3 -right-3 -bottom-3 border border-gold/20 rounded-lg pointer-events-none hidden md:block" />

      <div className="relative rounded-lg overflow-hidden border border-ink-6 shadow-sm">
        <img
          src="/team.jpg"
          alt="Команда клиники доктора Рамазановой Зульфии"
          className="w-full h-auto object-cover"
          loading="lazy"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/65 to-transparent p-5">
          <span className="text-white font-display font-semibold text-sm tracking-wide">
            Команда клиники
          </span>
        </div>
      </div>

      {/* Mini stats below photo */}
      <div className="grid grid-cols-2 gap-px mt-4 rounded-lg overflow-hidden border border-ink-6">
        {[['13', 'специалистов'], [`${patientStat.prefix} ${patientStat.value.toLocaleString('ru-RU')}`, patientStat.label]].map(([n, l]) => (
          <div key={l} className="bg-ink-2 py-3 text-center">
            <div className="font-display font-extrabold text-gold text-lg sm:text-xl">{n}</div>
            <div className="text-[9px] sm:text-[11px] text-dark/50 mt-0.5 leading-tight px-1">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section className="py-20 bg-ink">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-14 lg:gap-20 items-start">
          {/* Text */}
          <div>
            <span className="section-label">О клинике</span>
            <h2 className="section-title mb-2">Почему выбирают нас</h2>
            <div className="gold-bar" />
            <div className="space-y-4 mt-6">
              {PARAGRAPHS.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-dark/55">{p}</p>
              ))}
            </div>
            <p className="mt-6 text-sm text-dark/70 font-semibold leading-relaxed">
              С уважением, стоматология доктора Рамазановой Зульфии. ❤️
            </p>
            {/* Divider */}
            <div className="flex items-center gap-3 mt-8">
              <div className="flex-1 h-px bg-gradient-to-r from-gold/40 to-transparent" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#5f6d75" opacity=".6">
                <path d="M12 2C8 2 5 6 5 10c0 2.5 1 4.5 3 6l.5 6h7l.5-6c2-1.5 3-3.5 3-6 0-4-3-8-7-8z"/>
              </svg>
              <div className="flex-1 h-px bg-gradient-to-l from-gold/40 to-transparent" />
            </div>
          </div>

          {/* Team photo */}
          <TeamPhoto />
        </div>
      </div>
    </section>
  );
}
