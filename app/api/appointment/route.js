export const dynamic = 'force-dynamic';

export function GET() {
  const siteKey = process.env.SMARTCAPTCHA_SITE_KEY;
  if (!siteKey || !process.env.SMARTCAPTCHA_SECRET_KEY) {
    return Response.json({ error: 'Проверка недоступна' }, { status: 503 });
  }
  return Response.json({ siteKey });
}

async function verifyCaptcha(token) {
  const secret = process.env.SMARTCAPTCHA_SECRET_KEY;
  if (!secret || !process.env.SMARTCAPTCHA_SITE_KEY) return 503;
  if (typeof token !== 'string' || !token || token.length > 4096) return 403;

  try {
    const response = await fetch('https://smartcaptcha.cloud.yandex.ru/validate', {
      method: 'POST',
      body: new URLSearchParams({ secret, token }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return 503;
    const result = await response.json();
    return result.status === 'ok' ? 200 : 403;
  } catch {
    return 503;
  }
}

async function sendTelegram(text) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId   = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.log('[telegram] не настроен. Текст:', text);
    return { ok: true, dev: true };
  }

  const res = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    console.error('[telegram] ошибка:', err);
    return { ok: false };
  }
  return { ok: true };
}

function timestamp() {
  return new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Astrakhan' });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { type = 'appointment' } = body;

    if (type !== 'question') {
      const status = await verifyCaptcha(body.captchaToken);
      if (status !== 200) {
        const error = status === 403
          ? 'Пройдите проверку «Я не робот» ещё раз.'
          : 'Проверка недоступна. Запишитесь по телефону +7 (927) 077-19-00.';
        return Response.json({ ok: false, code: 'captcha', error }, { status });
      }
    }

    let text;

    if (type === 'question') {
      /* ── Задать вопрос ── */
      const { name, phone, question } = body;
      if (!name || !phone || !question) {
        return Response.json({ ok: false, error: 'Не заполнены обязательные поля' }, { status: 400 });
      }
      text = [
        '❓ <b>Новый вопрос с сайта</b>',
        '',
        `🙍 <b>Имя:</b> ${name}`,
        `📞 <b>Телефон:</b> ${phone}`,
        `💬 <b>Вопрос:</b> ${question.trim()}`,
        '',
        `🕐 ${timestamp()}`,
      ].join('\n');

    } else {
      /* ── Онлайн-запись ── */
      const { name, phone, reason, specialist } = body;
      if (!name || !phone) {
        return Response.json({ ok: false, error: 'Не заполнены обязательные поля' }, { status: 400 });
      }
      text = [
        '📋 <b>Новая запись с сайта</b>',
        '',
        `🙍 <b>Имя:</b> ${name}`,
        `📞 <b>Телефон:</b> ${phone}`,
        specialist?.trim() ? `👨‍⚕️ <b>Специалист:</b> ${specialist.trim()}` : null,
        reason?.trim()     ? `📝 <b>Причина:</b> ${reason.trim()}`         : null,
        '',
        `🕐 ${timestamp()}`,
      ].filter(Boolean).join('\n');
    }

    const result = await sendTelegram(text);
    if (!result.ok) {
      return Response.json({ ok: false, error: 'Ошибка отправки' }, { status: 502 });
    }
    return Response.json({ ok: true });

  } catch (e) {
    console.error('[appointment] exception:', e);
    return Response.json({ ok: false, error: 'Внутренняя ошибка' }, { status: 500 });
  }
}
