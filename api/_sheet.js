// Adds one row to the "ELE заявки от сайта" Google Sheet through its Apps Script web app.
// Env vars: SHEET_URL (the web app URL) and SHEET_TOKEN (shared secret the script checks).
// Never throws: a sheet problem must not break the reply to the visitor.
module.exports = async function saveToSheet(row) {
  const url = process.env.SHEET_URL, token = process.env.SHEET_TOKEN;
  if (!url || !token) return false;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...row, token }),
      redirect: 'follow',
      signal: ctrl.signal
    });
    clearTimeout(timer);
    if (!r.ok) console.error('Sheet error', r.status);
    return r.ok;
  } catch (e) {
    console.error('Sheet request failed', e && e.name);
    return false;
  }
};
