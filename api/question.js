// Saves a question typed into the chat assistant ("Попитайте ни нещо") as a row in the
// "ELE заявки от сайта" Google Sheet, so the team can see what visitors really ask.
// It uses the same Apps Script and columns as the consultation form:
//   Име = "Въпрос в чата", "От чат асистента" = the question, "Откъде дойде" = visit source,
//   "Имейл изпратен" = whether the assistant had a ready answer.
// No AI and no paid service. Env vars: SHEET_URL, SHEET_TOKEN (see api/_sheet.js).

const saveToSheet = require('./_sheet');

const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
// A sheet cell that starts with = + - @ would be read as a formula.
const safe = s => /^[=+\-@]/.test(s) ? "'" + s : s;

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

  const q = clean(b.q, 500);
  // Bots post at once; a person has had the page open for a few seconds before typing.
  if (Number(b.t) > 0 && Number(b.t) < 3000) return res.status(200).json({ ok: true });
  if (q.replace(/[^\p{L}\p{N}]/gu, '').length < 3) return res.status(422).json({ ok: false, error: 'too_short' });

  const topic = clean(b.topic, 40);
  const saved = await saveToSheet({
    name: 'Въпрос в чата',
    note: safe(q),
    src: safe(clean(b.src, 120)),
    mailed: topic ? 'въпрос в чата · асистентът отговори (' + topic + ')' : 'въпрос в чата · без готов отговор'
  });
  return res.status(200).json({ ok: true, saved });
};
