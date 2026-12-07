/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      // ── Цветовая тема ────────────────────────────────────────────────────
      // Холодная сине-серая (slate) гамма по фирменному макету «Проф. гигиена».
      // Имена токенов сохранены (gold/ink/dark), меняются только значения —
      // так реколор охватывает весь сайт, не трогая классы в разметке.
      // Прежняя тёплая золото-бежевая палитра лежит в .theme-backup-*.
      colors: {
        // Акцент (slate): кнопки, ссылки, подписи, иконки. Раньше был золотым.
        gold: {
          DEFAULT: '#5f6d75',  // основной slate — плашка «за 3900 ₽», нижняя панель
          dark:    '#49555c',  // тёмный slate для hover
          light:   '#eef1f2',  // светлая подложка акцента
        },
        // Светлые холодные фоны страниц и карточек. Раньше — тёплый крем.
        ink: {
          DEFAULT: '#f4f6f7',
          2: '#ffffff',
          3: '#e9edef',
          4: '#f0f3f4',
          5: '#dbe0e3',
          6: '#c9d1d5',  // границы
        },
        // Тёмный текст (холодный графит-slate). Раньше — тёплый коричневый.
        dark: {
          DEFAULT: '#2b353a',  // основной тёмный — как «ПРОФ» на макете
          2: '#3a464c',
          3: '#546066',
          4: '#77828a',
          5: '#98a2a8',
        },
      },
      fontFamily: {
        sans:    ['"Open Sans"', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      // Минимум 14 px для подписей, 16 px для основного текста.
      // Единая шкала действует во всех разделах и формах.
      fontSize: {
        xs: ['0.875rem', { lineHeight: '1.45' }],
        sm: ['1rem', { lineHeight: '1.6' }],
        base: ['1.125rem', { lineHeight: '1.6' }],
        lg: ['1.25rem', { lineHeight: '1.45' }],
        xl: ['1.5rem', { lineHeight: '1.35' }],
        '2xl': ['1.875rem', { lineHeight: '1.25' }],
        '3xl': ['2.25rem', { lineHeight: '1.2' }],
        '4xl': ['2.75rem', { lineHeight: '1.15' }],
      },
      maxWidth: {
        container: '1280px',
      },
      keyframes: {
        fadeDown: {
          from: { opacity: '0', transform: 'translateY(-6px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        modalIn: {
          from: { opacity: '0', transform: 'scale(.95) translateY(12px)' },
          to:   { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        waScale: {
          '0%,100%': { transform: 'scale(1)' },
          '50%':     { transform: 'scale(1.08)' },
        },
        countUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeDown: 'fadeDown .18s ease both',
        modalIn:  'modalIn .22s ease both',
        waScale:  'waScale 1.6s ease-in-out infinite',
        countUp:  'countUp .5s ease both',
      },
    },
  },
  plugins: [],
};
