'use client';
import { useState } from 'react';
import Link from 'next/link';
import AppointmentCaptcha from '@/components/ui/AppointmentCaptcha';
import { SITE } from '@/lib/data';

function formatPhone(raw) {
  const d = raw.replace(/\D/g, '').slice(0, 11);
  if (!d) return '';
  const n = (d.startsWith('8') || d.startsWith('7')) ? d.slice(1) : d;
  const s = n.slice(0, 10);
  let out = '+7';
  if (s.length > 0) out += ' (' + s.slice(0, 3);
  if (s.length >= 3) out += ') ' + s.slice(3, 6);
  if (s.length >= 6) out += '-' + s.slice(6, 8);
  if (s.length >= 8) out += '-' + s.slice(8, 10);
  return out;
}

export default function AppointmentSection() {
  const [form, setForm]       = useState({ name: '', phone: '', reason: '' });
  const [agreed, setAgreed]   = useState(false);
  const [status, setStatus]   = useState('idle'); // idle | loading | success | error
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaAttempt, setCaptchaAttempt] = useState(0);
  const [captchaError, setCaptchaError] = useState('');
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed || !captchaToken || status === 'loading') return;

    setCaptchaError('');
    setStatus('loading');

    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, captchaToken }),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => null);
        if (error?.code === 'captcha') setCaptchaError(error.error);
      }
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', phone: '', reason: '' });
        setAgreed(false);
        setTimeout(() => setStatus('idle'), 8000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    } finally {
      setCaptchaToken('');
      setCaptchaAttempt((attempt) => attempt + 1);
    }
  };

  return (
    <section className="py-20 bg-ink-3 border-t border-ink-6">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-14 items-center">

          {/* Left — text */}
          <div>
            <span className="section-label">Запишитесь сейчас</span>
            <h2 className="section-title mb-4">Онлайн-запись на приём</h2>
            <div className="gold-bar" />
            <p className="text-sm text-dark/55 leading-relaxed mb-6">
              Заполните форму — мы получим ваш запрос в WhatsApp и свяжемся для подтверждения удобного времени.
            </p>
            <div className="space-y-3 text-sm text-dark/55">
              {[
                ['📍', SITE.addresses[0]],
                ['🕐', SITE.hours],
                ['📞', SITE.phones[0]],
              ].map(([ic, t]) => (
                <div key={t} className="flex items-center gap-2">
                  <span>{ic}</span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 bg-gold/10 border border-gold/25 rounded-lg px-4 py-2.5 text-sm text-dark/70">
              <span className="text-gold font-bold">✓</span>
              <span>Консультация бесплатная</span>
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-ink-2 border border-ink-6 rounded-lg p-5 sm:p-8">

            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">✓</div>
                <div className="font-display font-bold text-gold text-xl mb-2">Заявка отправлена!</div>
                <p className="text-sm text-dark/55">Администратор свяжется с вами в ближайшее время.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-display font-semibold uppercase tracking-wider text-dark/55 mb-1.5">
                    Имя *
                  </label>
                  <input value={form.name} onChange={(e) => set('name')(e.target.value)}
                    placeholder="Ваше имя" required
                    className="input-field" />
                </div>
                <div>
                  <label className="block text-[11px] font-display font-semibold uppercase tracking-wider text-dark/55 mb-1.5">
                    Телефон *
                  </label>
                  <input value={form.phone}
                    onChange={(e) => set('phone')(formatPhone(e.target.value))}
                    placeholder="+7 (___) ___-__-__" type="tel" required
                    className="input-field" />
                </div>
                <div>
                  <label className="block text-[11px] font-display font-semibold uppercase tracking-wider text-dark/55 mb-1.5">
                    Причина обращения
                  </label>
                  <textarea value={form.reason} onChange={(e) => set('reason')(e.target.value)}
                    placeholder="Опишите причину обращения или выберите услугу"
                    rows={3} className="input-field resize-none" />
                </div>
                <label className="flex gap-2.5 items-start text-[12px] text-dark/55 cursor-pointer">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 accent-[#5f6d75]" />
                  <span>Я согласен(а) на обработку{' '}
                    <Link href="/soglasie" target="_blank" className="text-gold/80 hover:underline">
                      персональных данных
                    </Link>
                  </span>
                </label>

                <AppointmentCaptcha key={captchaAttempt} onToken={setCaptchaToken} />
                {captchaError && <p role="alert" className="text-sm text-red-600">{captchaError}</p>}
                {status === 'error' && !captchaError && (
                  <p className="text-xs text-red-500/70 text-center">
                    Не удалось отправить заявку. Позвоните нам: +7 (927) 077-19-00
                  </p>
                )}

                <button type="submit"
                  disabled={!agreed || !captchaToken || status === 'loading'}
                  className={`w-full py-3.5 font-display font-semibold text-sm rounded tracking-wide transition-all duration-200
                    ${agreed && captchaToken && status !== 'loading'
                      ? 'bg-gold text-white hover:bg-gold-dark'
                      : 'bg-ink-6 text-dark/25 cursor-not-allowed'}`}>
                  {status === 'loading' ? 'Отправка…' : 'Записаться на приём'}
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
