// Sends a consultation request from the home page form through Resend.
// Env vars (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required; without it the endpoint answers 503 {fallback:true}
//                   and the page falls back to a prefilled email instead.
//   CONTACT_TO      who receives requests (comma-separated), default academia_ele@abv.bg
//   CONTACT_FROM    sender, must be on a domain verified in Resend,
//                   default "Academia ELE <forma@academiaele.eu>"
//   SHEET_URL       optional; Apps Script web app that adds each request as a row
//                   to the "ELE заявки от сайта" Google Sheet
//   SHEET_TOKEN     shared secret the Apps Script checks

const TO = (process.env.CONTACT_TO || 'academia_ele@abv.bg').split(',').map(s => s.trim()).filter(Boolean);
const FROM = process.env.CONTACT_FROM || 'Academia ELE <forma@academiaele.eu>';

const FIELDS = {
  name: 'Име', phone: 'Телефон', age: 'Възраст на детето', place: 'Локация',
  lang: 'Език', prog: 'Програма', time: 'Удобно време за обаждане', note: 'От чат асистента', src: 'Откъде дойде'
};
const LIMIT = { name: 100, phone: 40, age: 60, place: 80, lang: 40, prog: 80, time: 20, note: 300, src: 120 };

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);

function emailHtml(d, when) {
  const rows = Object.keys(FIELDS).filter(k => d[k]).map(k =>
    `<tr><td style="padding:10px 16px 10px 0;color:#6b7385;font-size:13px;white-space:nowrap;vertical-align:top">${FIELDS[k]}</td>` +
    `<td style="padding:10px 0;color:#10284a;font-size:15px">${k === 'phone'
      ? `<a href="tel:${esc(d.phone.replace(/[^\d+]/g, ''))}" style="color:#10284a;font-weight:600">${esc(d.phone)}</a>`
      : esc(d[k])}</td></tr>`).join('');
  return `<!doctype html><html lang="bg"><body style="margin:0;background:#f3efe6;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3efe6;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fbf9f4;border-radius:6px;overflow:hidden">
<tr><td style="background:#10284a;padding:22px 28px;color:#efe9dd;font-size:13px;letter-spacing:.14em;text-transform:uppercase">Академия ЕЛЕ <span style="color:#d6b475">·</span> Нова заявка</td></tr>
<tr><td style="padding:28px 28px 8px"><h1 style="margin:0 0 6px;font-family:Georgia,serif;font-weight:normal;font-size:24px;color:#10284a">Заявка за безплатна консултация</h1>
<p style="margin:0;color:#455066;font-size:14px">Изпратена от сайта на ${esc(when)}. Обадете се в рамките на един работен ден.</p></td></tr>
<tr><td style="padding:12px 28px 28px"><table role="presentation" cellpadding="0" cellspacing="0" style="border-top:1px solid #e4dccb;width:100%">${rows}</table></td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #e4dccb;color:#85662c;font-size:12px">academiaele.eu · формата за консултация</td></tr>
</table></td></tr></table></body></html>`;
}

function emailText(d, when) {
  return `Нова заявка за безплатна консултация (${when})\n\n` +
    Object.keys(FIELDS).filter(k => d[k]).map(k => `${FIELDS[k]}: ${d[k]}`).join('\n') +
    '\n\nacademiaele.eu';
}

// Adds the request to the Google Sheet. Never blocks or breaks the reply to the visitor.
async function saveToSheet(d, mailed) {
  const url = process.env.SHEET_URL, token = process.env.SHEET_TOKEN;
  if (!url || !token) return;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, mailed, token }),
      redirect: 'follow',
      signal: ctrl.signal
    });
    clearTimeout(timer);
    if (!r.ok) console.error('Sheet error', r.status);
  } catch (e) {
    console.error('Sheet request failed', e && e.name);
  }
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }

  const origin = req.headers.origin || '';
  if (origin && !/^https:\/\/((www\.)?academiaele\.eu|[a-z0-9-]+\.vercel\.app)$/.test(origin) && !/^http:\/\/localhost(:\d+)?$/.test(origin)) {
    return res.status(403).json({ ok: false });
  }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, error: 'bad_request' });

  // Spam traps: a hidden field people never see, and a form sent faster than a person can fill it.
  if (b.website || (Number(b.t) > 0 && Number(b.t) < 2500)) return res.status(200).json({ ok: true });

  const d = {};
  for (const k of Object.keys(FIELDS)) d[k] = clean(b[k], LIMIT[k]);
  if (d.name.length < 2 || d.phone.replace(/\D/g, '').length < 9 || b.ok !== true) {
    return res.status(422).json({ ok: false, error: 'invalid' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    await saveToSheet(d, 'не (няма ключ за Resend, отворен е имейл)');
    return res.status(503).json({ ok: false, fallback: true });
  }

  const when = new Date().toLocaleString('bg-BG', { timeZone: 'Europe/Sofia', dateStyle: 'long', timeStyle: 'short' });
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: TO,
        subject: `Нова заявка: ${d.name} · ${d.lang || 'консултация'}`,
        html: emailHtml(d, when),
        text: emailText(d, when),
        tags: [{ name: 'source', value: 'contact_form' }]
      })
    });
    if (!r.ok) {
      console.error('Resend error', r.status, await r.text().catch(() => ''));
      await saveToSheet(d, 'не (грешка при изпращане)');
      return res.status(502).json({ ok: false, fallback: true });
    }
    await saveToSheet(d, 'да');
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Resend request failed', e);
    await saveToSheet(d, 'не (грешка при изпращане)');
    return res.status(502).json({ ok: false, fallback: true });
  }
};
