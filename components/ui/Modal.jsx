'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import AppointmentCaptcha from '@/components/ui/AppointmentCaptcha';
import { SPECIALIST_LIST } from '@/lib/data';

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

function Overlay({ onClose, children }) {
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}>
      <div className="bg-ink-4 border border-ink-6 rounded-lg w-full max-w-md max-h-[92dvh] overflow-y-auto shadow-[0_24px_64px_rgba(0,0,0,.7)]"
        style={{ animation: 'modalIn .22s ease both' }}
        onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}
          className="absolute top-3 right-4 text-dark/35 hover:text-dark/80 text-xl font-mono transition-colors z-10 leading-none"
          style={{ position: 'sticky', float: 'right', marginRight: '-8px', marginTop: '-4px' }}>
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text', as = 'input' }) {
  const [focused, setFocused] = useState(false);
  const cls = `input-field ${focused ? 'border-gold' : ''}`;
  const handleChange = (e) => {
    if (type === 'tel') onChange(formatPhone(e.target.value));
    else onChange(e.target.value);
  };
  return (
    <div>
      <label className="block text-[11px] font-display font-semibold uppercase tracking-wider text-dark/40 mb-1.5">{label}</label>
      {as === 'textarea'
        ? <textarea value={value} onChange={handleChange} placeholder={placeholder}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            className={`${cls} h-20 resize-none`} />
        : <input type={type} value={value} onChange={handleChange} placeholder={placeholder}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            className={cls} />
      }
    </div>
  );
}

function SuccessView({ title, text, onClose }) {
  return (
    <div className="p-8 text-center">
      <div className="text-4xl mb-4">✓</div>
      <div className="font-display font-bold text-gold text-xl mb-2">{title}</div>
      <p className="text-sm text-dark/55 mb-6">{text}</p>
      <button onClick={onClose}
        className="px-6 py-2.5 bg-gold text-white font-display font-semibold text-sm rounded tracking-wide hover:bg-gold-dark transition-colors">
        Закрыть
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════
   AskModal — Задать вопрос
═══════════════════════════════════════ */
export function AskModal({ onClose }) {
  const [f, setF]           = useState({ name: '', phone: '', question: '' });
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const set = (k) => (v) => setF((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async () => {
    if (!agreed || status === 'loading') return;
    setStatus('loading');
    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'question', ...f }),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <Overlay onClose={onClose}>
        <SuccessView
          title="Вопрос отправлен!"
          text="Мы получили ваш вопрос и свяжемся с вами в ближайшее время."
          onClose={onClose}
        />
      </Overlay>
    );
  }

  return (
    <Overlay onClose={onClose}>
      <div className="p-5 sm:p-8">
        <div className="font-display font-bold text-xl text-gold mb-1">Задать вопрос</div>
        <div className="gold-bar mb-5" />
        <div className="space-y-4">
          <Field label="Имя *"     value={f.name}     onChange={set('name')}     placeholder="Ваше имя" />
          <Field label="Телефон *" value={f.phone}    onChange={set('phone')}    placeholder="+7 (___) ___-__-__" type="tel" />
          <Field label="Вопрос *"  value={f.question} onChange={set('question')} placeholder="Введите ваш вопрос" as="textarea" />
          <label className="flex gap-2.5 items-start text-[12px] text-dark/40 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 accent-[#5f6d75]" />
            <span>Я согласен(а) на обработку{' '}
              <Link href="/soglasie" target="_blank" className="text-gold underline hover:text-gold-dark">персональных данных</Link>
            </span>
          </label>
          {status === 'error' && (
            <p className="text-xs text-red-500/70 text-center">Не удалось отправить. Позвоните: +7 (927) 077-19-00</p>
          )}
          <button
            disabled={!agreed || status === 'loading'}
            onClick={handleSubmit}
            className={`w-full py-3 font-display font-semibold text-sm rounded tracking-wide transition-all duration-200
              ${agreed && status !== 'loading' ? 'bg-gold text-white hover:bg-gold-dark' : 'bg-ink-6 text-dark/25 cursor-not-allowed'}`}>
            {status === 'loading' ? 'Отправка…' : 'Отправить'}
          </button>
        </div>
      </div>
    </Overlay>
  );
}

/* ═══════════════════════════════════════
   BookModal — Онлайн-запись
═══════════════════════════════════════ */
export function BookModal({ onClose }) {
  const [f, setF]           = useState({ name: '', phone: '', specialist: '', reason: '' });
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState('idle');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaAttempt, setCaptchaAttempt] = useState(0);
  const [captchaError, setCaptchaError] = useState('');
  const set = (k) => (v) => setF((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async () => {
    if (!agreed || !captchaToken || status === 'loading') return;
    setCaptchaError('');
    setStatus('loading');
    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'appointment', ...f, captchaToken }),
      });
      if (!res.ok) {
        const error = await res.json().catch(() => null);
        if (error?.code === 'captcha') setCaptchaError(error.error);
      }
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    } finally {
      setCaptchaToken('');
      setCaptchaAttempt((attempt) => attempt + 1);
    }
  };

  if (status === 'success') {
    return (
      <Overlay onClose={onClose}>
        <SuccessView
          title="Заявка принята!"
          text="Администратор свяжется с вами для подтверждения удобного времени."
          onClose={onClose}
        />
      </Overlay>
    );
  }

  return (
    <Overlay onClose={onClose}>
      <div className="p-5 sm:p-8">
        <div className="font-display font-bold text-xl text-gold mb-1">Онлайн-запись</div>
        <div className="gold-bar mb-5" />
        <div className="space-y-4">
          <Field label="Имя *"     value={f.name}  onChange={set('name')}  placeholder="Ваше имя" />
          <Field label="Телефон *" value={f.phone} onChange={set('phone')} placeholder="+7 (___) ___-__-__" type="tel" />
          <div>
            <label className="block text-[11px] font-display font-semibold uppercase tracking-wider text-dark/40 mb-1.5">Специалист</label>
            <select value={f.specialist} onChange={(e) => setF((prev) => ({ ...prev, specialist: e.target.value }))}
              className="input-field">
              <option value="">В клинику (по умолчанию)</option>
              {SPECIALIST_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <Field label="Причина обращения" value={f.reason} onChange={set('reason')}
            placeholder="Опишите причину обращения" as="textarea" />
          <label className="flex gap-2.5 items-start text-[12px] text-dark/40 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 accent-[#5f6d75]" />
            <span>Я согласен(а) на обработку{' '}
              <Link href="/soglasie" target="_blank" className="text-gold underline hover:text-gold-dark">персональных данных</Link>
            </span>
          </label>
          <AppointmentCaptcha key={captchaAttempt} onToken={setCaptchaToken} />
          {captchaError && <p role="alert" className="text-sm text-red-600">{captchaError}</p>}
          {status === 'error' && !captchaError && (
            <p className="text-xs text-red-500/70 text-center">Не удалось отправить. Позвоните: +7 (927) 077-19-00</p>
          )}
          <button
            disabled={!agreed || !captchaToken || status === 'loading'}
            onClick={handleSubmit}
            className={`w-full py-3 font-display font-semibold text-sm rounded tracking-wide transition-all duration-200
              ${agreed && captchaToken && status !== 'loading' ? 'bg-gold text-white hover:bg-gold-dark' : 'bg-ink-6 text-dark/25 cursor-not-allowed'}`}>
            {status === 'loading' ? 'Отправка…' : 'Записаться'}
          </button>
        </div>
      </div>
    </Overlay>
  );
}
