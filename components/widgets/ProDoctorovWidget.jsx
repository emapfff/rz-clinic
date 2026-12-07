'use client';
import Script from 'next/script';

// Виджет рейтинга и отзывов ПроДокторов.
//
// ── Как подключить ──────────────────────────────────────────────────────────
// 1. Личный кабинет prodoctorov.ru → Маркетинг → Виджеты → выбрать формат
//    → «Скопировать код виджета».
// 2. Скопированный код выглядит примерно так:
//
//      <div id="pd-widget-12345"></div>
//      <script src="https://prodoctorov.ru/widget/js/abc123.js"></script>
//
// 3. Подставить оттуда два значения в константы ниже.
//
// Пока значения пустые — компонент ничего не выводит, сайт работает как обычно.
// Сделано так же, как с Яндекс.Метрикой: ненастроенный виджет не должен
// ломать страницу.

const WIDGET_CONTAINER_ID = '';  // id из <div id="...">
const WIDGET_SCRIPT_URL   = '';  // адрес из <script src="...">

export default function ProDoctorovWidget({ className = '' }) {
  if (!WIDGET_CONTAINER_ID || !WIDGET_SCRIPT_URL) return null;

  return (
    <div className={className}>
      <div id={WIDGET_CONTAINER_ID} />
      {/*
        lazyOnload — скрипт грузится последним, уже после отрисовки страницы.
        Виджет появится с небольшой задержкой, зато сторонний код не задержит
        показ основного содержимого.
      */}
      <Script src={WIDGET_SCRIPT_URL} strategy="lazyOnload" />
    </div>
  );
}
