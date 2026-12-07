import Link from 'next/link';
import { SITE } from '@/lib/data';

export const metadata = {
  alternates: { canonical: '/soglasie' },
  title: 'Согласие на обработку персональных данных',
  description:
    'Согласие на обработку персональных данных в соответствии с ФЗ-152 — ' +
    SITE.fullName +
    ', г. Астрахань.',
};

function BulletList({ items }) {
  return (
    <ul className="space-y-1.5 mb-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-1.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function NumList({ items }) {
  return (
    <ol className="space-y-2">
      {items.map((text, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gold/15 border border-gold/30 text-gold text-[10px] font-bold flex items-center justify-center leading-none mt-0.5">
            {i + 1}
          </span>
          <span className="text-justify">{text}</span>
        </li>
      ))}
    </ol>
  );
}

function Note({ children }) {
  return (
    <div className="border-l-2 border-gold bg-gold/8 rounded-r px-4 py-3 text-sm text-dark/70 leading-relaxed my-3">
      {children}
    </div>
  );
}

export default function SoglasiyePage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-ink py-12 border-b border-ink-6">
        <div className="container">
          <span className="section-label">Персональные данные</span>
          <h1
            className="font-display font-extrabold text-dark mt-1"
            style={{ fontSize: 'clamp(22px, 3vw, 36px)' }}
          >
            Согласие на обработку персональных данных
          </h1>
          <div className="gold-bar mt-3" />
        </div>
      </div>

      {/* Content */}
      <section className="py-14 bg-ink-4">
        <div className="container max-w-2xl">
          <div className="bg-ink-2 border border-ink-6 rounded-lg p-6 sm:p-8 text-sm text-dark/65 leading-relaxed space-y-5">

            {/* Преамбула */}
            <p className="text-justify">
              В соответствии с требованиями статьи 9 Федерального закона от 27.07.2006 № 152-ФЗ
              «О персональных данных» (в редакции Федерального закона от 14.07.2022 № 266-ФЗ
              и изменений, вступивших в силу с 01.09.2025), проставляя отметку в форме на сайте,
              я (далее — Пользователь) подтверждаю своё согласие на обработку{' '}
              <strong className="text-dark">{SITE.legalName}</strong>{' '}
              (ИНН: {SITE.inn}, ОГРН: {SITE.ogrn}; юридический адрес: {SITE.legalAddr};
              далее — Оператор) моих персональных данных на условиях, изложенных ниже.
            </p>

            {/* Перечень */}
            <div>
              <p className="mb-2 font-semibold text-dark">
                Перечень персональных данных, на обработку которых даётся согласие:
              </p>
              <BulletList items={[
                'Фамилия, имя, отчество;',
                'Номер мобильного телефона;',
                'Адрес электронной почты (при наличии).',
              ]} />
              <Note>
                Через формы сайта не собираются специальные категории персональных данных
                (сведения о состоянии здоровья, диагнозах и т.п.). Медицинские данные
                обрабатываются исключительно в рамках оказания услуг на основании отдельного
                письменного согласия пациента.
              </Note>
            </div>

            {/* Цели */}
            <div>
              <p className="font-semibold text-dark mb-3">Цели обработки персональных данных:</p>
              <NumList items={[
                'Организация записи на приём и установление обратной связи с Пользователем; информирование о предстоящих визитах и услугах клиники.',
                'Обеспечение работы сайта и его технической поддержки.',
                'Анализ посещаемости сайта с использованием сервиса «Яндекс.Метрика» (обезличенные данные).',
                'Исполнение требований законодательства Российской Федерации.',
              ]} />
            </div>

            {/* Порядок */}
            <div>
              <p className="font-semibold text-dark mb-3">
                Порядок обработки и передача данных третьим лицам:
              </p>
              <NumList items={[
                'Оператор не ведёт собственных баз данных с персональными данными Пользователей. Данные, переданные через формы сайта, обрабатываются автоматически исключительно для их немедленной пересылки по назначению и не хранятся на серверах сайта.',
                'Персональные данные Пользователя (имя, номер телефона) однократно передаются в мессенджер Telegram (Telegram FZ-LLC, ОАЭ) с использованием Telegram Bot API — в целях доставки уведомления о заявке сотрудникам клиники.',
                'Обезличенные технические данные (IP-адрес, тип устройства и браузера, действия на сайте) передаются ООО «ЯНДЕКС» (ИНН: 7736207543) для работы сервиса веб-аналитики «Яндекс.Метрика».',
                'В иных случаях персональные данные не передаются третьим лицам без явного согласия Пользователя, за исключением случаев, предусмотренных законодательством Российской Федерации.',
              ]} />
              <Note>
                <strong className="text-dark">Трансграничная передача данных.</strong>{' '}
                Передача данных через Telegram Bot API означает их трансграничную передачу на
                серверы компании Telegram FZ-LLC, расположенные за пределами Российской Федерации
                (ОАЭ). Проставляя отметку о согласии, Пользователь выражает согласие на такую
                передачу в объёме, необходимом для организации записи на приём.
              </Note>
            </div>

            {/* Срок */}
            <div>
              <p className="font-semibold text-dark mb-3">Срок действия согласия и порядок отзыва:</p>
              <NumList items={[
                'Настоящее согласие действует с момента его предоставления (проставления отметки на сайте) и до момента достижения целей обработки или отзыва согласия Пользователем. Поскольку Оператор не хранит данные после их передачи, обработка фактически прекращается в момент отправки уведомления.',
                `Пользователь вправе отозвать своё согласие, направив письменное заявление по адресу: ${SITE.legalAddr}, или по электронной почте: ${SITE.email}.`,
                'Отзыв согласия не влияет на законность обработки, осуществлённой до момента получения отзыва.',
              ]} />
            </div>

          </div>

          {/* Link to privacy policy */}
          <div className="mt-6 flex items-center gap-4 p-4 bg-ink-2 border border-ink-6 rounded-lg">
            <div className="text-2xl">📄</div>
            <div className="flex-1 text-sm text-dark/60">
              Полный порядок обработки персональных данных описан в{' '}
              <Link href="/politika" className="text-gold hover:underline">
                Политике конфиденциальности
              </Link>{' '}
              в соответствии со ст. 18.1 Федерального закона № 152-ФЗ.
            </div>
            <Link href="/politika"
              className="flex-shrink-0 px-4 py-2 border border-gold/40 text-gold text-xs font-display font-semibold rounded hover:bg-gold/5 transition-colors">
              Открыть →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
