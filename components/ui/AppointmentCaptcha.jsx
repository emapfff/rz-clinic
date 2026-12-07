'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

export default function AppointmentCaptcha({ onToken }) {
  const container = useRef(null);
  const [siteKey, setSiteKey] = useState('');
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/appointment', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('CAPTCHA configuration unavailable');
        const config = await response.json();
        if (!controller.signal.aborted) setSiteKey(config.siteKey);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError('Проверка недоступна. Запишитесь по телефону +7 (927) 077-19-00.');
        }
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const captcha = window.smartCaptcha;
    if (!ready || !siteKey || !captcha || !container.current) return;

    const id = captcha.render(container.current, { sitekey: siteKey, hl: 'ru', callback: onToken });
    captcha.subscribe(id, 'token-expired', () => onToken(''));
    return () => captcha.destroy(id);
  }, [ready, siteKey, onToken]);

  return (
    <div>
      {siteKey && (
        <Script
          id="appointment-smartcaptcha"
          src="https://smartcaptcha.cloud.yandex.ru/captcha.js?render=onload"
          onReady={() => {
            if (window.smartCaptcha) setReady(true);
            else setError('Не удалось загрузить проверку. Обновите страницу.');
          }}
          onError={() => setError('Не удалось загрузить проверку. Обновите страницу.')}
        />
      )}
      {error ? <p role="alert" className="text-sm text-red-600">{error}</p> : (
        <>
          {!ready && <p role="status" className="text-sm text-dark/70">Загрузка проверки…</p>}
          <div ref={container} className={ready ? 'min-h-[100px]' : undefined} />
        </>
      )}
    </div>
  );
}
