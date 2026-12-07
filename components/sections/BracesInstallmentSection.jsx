import Link from 'next/link';

export default function BracesInstallmentSection() {
  return (
    <section aria-labelledby="braces-installment-title" className="bg-ink pt-8 sm:pt-12">
      <div className="container">
        <div className="grid gap-6 rounded-xl border border-ink-6 bg-ink-2 p-5 shadow-sm sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-10">
          <div>
            <h2 id="braces-installment-title" className="font-display text-2xl font-bold leading-tight text-dark sm:text-4xl">
              Делаем качественную стоматологию доступнее
            </h2>
            <p className="mt-3 text-base leading-relaxed text-dark/80">
              Брекеты в рассрочку на 6 месяцев.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-dark/70">
              Имеются противопоказания. Необходима консультация специалиста.
            </p>
          </div>
          <div className="rounded-lg bg-ink-3 p-5 sm:p-6">
            <p className="text-dark">
              <strong className="whitespace-nowrap font-display text-3xl sm:text-4xl">18&nbsp;500&nbsp;₽</strong>
              <span className="ml-2 inline-block text-base">в месяц</span>
            </p>
            <Link href="/uslugi/ortodontiya" className="btn-gold mt-4 w-full text-center sm:w-auto">
              Подробнее об ортодонтии
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
