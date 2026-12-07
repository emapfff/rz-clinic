import Breadcrumb from '@/components/layout/Breadcrumb';
import AppointmentSection from '@/components/sections/AppointmentSection';

export const metadata = {
  alternates: { canonical: '/o-nas/informatsiya-dlya-patsientov' },
  title: 'Информация для пациентов',
  description: 'Полезная информация для пациентов стоматологии доктора Рамазановой Зульфии в Астрахани.',
};

const BLOCKS = [
  {
    title: 'Как записаться на приём',
    icon: '📅',
    items: [
      'Позвоните по номеру +7 (927) 077-19-00',
      'Заполните онлайн-форму на сайте — мы перезвоним',
      'Напишите в WhatsApp для быстрой записи',
    ],
  },
  {
    title: 'Подготовка к первому визиту',
    icon: '📋',
    items: [
      'Возьмите с собой паспорт',
      'При наличии — результаты предыдущих рентгеновских снимков',
      'Сообщите о хронических заболеваниях и принимаемых препаратах',
      'Приходите за 10–15 минут до назначенного времени',
    ],
  },
  {
    title: 'Режим работы',
    icon: '🕐',
    items: [
      'Пн – Вс: с 9:00 до 20:00',
      'Без перерывов и выходных',
    ],
  },
  {
    title: 'Оплата',
    icon: '💳',
    items: [
      'Принимаем оплату наличными и картой',
      'Оформление налогового вычета — поможем подготовить документы',
    ],
  },
  {
    title: 'Права пациента',
    icon: '⚖️',
    items: [
      'Право на получение информации о своём состоянии здоровья',
      'Право на информированное согласие перед любым вмешательством',
      'Право отказаться от медицинского вмешательства',
      'Конфиденциальность медицинских сведений',
    ],
  },
  {
    title: 'Для детей',
    icon: '🧸',
    items: [
      'Дети принимаются с 3 лет',
      'Первые 3 визита — адаптационные (без лечения)',
      'При желании родитель присутствует во время лечения',
      'Доступна седация и лечение под наркозом',
    ],
  },
];

export default function PatientInfoPage() {
  return (
    <>
      <Breadcrumb items={[
        { label: 'О нас', href: '/o-nas' },
        { label: 'Для пациентов', href: '/o-nas/informatsiya-dlya-patsientov' }
      ]} />
      <div className="bg-ink py-12">
        <div className="container">
          <h1 className="font-display font-extrabold text-dark mb-3" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>
            Информация для пациентов
          </h1>
          <div className="gold-bar" />
        </div>
      </div>

      <section className="py-12 bg-ink-4">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {BLOCKS.map((block, i) => (
              <div key={i} className="bg-ink-2 border border-ink-6 rounded-lg p-6 hover:border-gold/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{block.icon}</span>
                  <h2 className="font-display font-bold text-dark">{block.title}</h2>
                </div>
                <ul className="space-y-2">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-dark/65">
                      <span className="text-gold flex-shrink-0 mt-0.5">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
