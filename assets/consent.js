/* Google Analytics 4 (G-ZR5FE5YLG3) with Consent Mode v2, plus Microsoft Clarity after consent.
   Nothing is stored until the visitor accepts: analytics_storage stays "denied"
   by default, and GA only sends cookieless pings. Choice is kept in localStorage. */
(function () {
  var KEY = 'ele-consent';
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}

  function update(granted) {
    gtag('consent', 'update', {
      analytics_storage: granted ? 'granted' : 'denied'
    });
    if (granted) clarity();
  }

  /* Microsoft Clarity (heatmaps, session replays), project zvbprode2w.
     Loaded only after the visitor accepts; it masks form fields by default. */
  function clarity() {
    if (window.clarity) return;
    if (!/(^|\.)academiaele\.eu$/.test(location.hostname)) return; /* no recordings from previews */
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', 'zvbprode2w');
    window.clarity('consent');
  }

  if (choice === 'yes') { update(true); return; }
  if (choice === 'no') { return; }

  function show() {
    var css = document.createElement('style');
    css.textContent =
      '.ck{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:90;' +
      'display:flex;align-items:center;gap:14px;max-width:calc(100% - 24px);padding:6px 6px 6px 16px;white-space:nowrap;' +
      'background:rgba(8,20,37,.94);color:#efe9dd;border:1px solid rgba(214,180,117,.35);border-radius:999px;' +
      'font:300 13px/1 Jost,system-ui,sans-serif;letter-spacing:.01em}' +
      '.ck p{margin:0;overflow:hidden;text-overflow:ellipsis}' +
      '.ck button{font:inherit;padding:7px 12px;cursor:pointer;border:0;border-radius:999px;background:transparent;color:#c9c2b4}' +
      '.ck button.y{background:#d6b475;color:#10284a;font-weight:500}' +
      '.ck button:focus-visible{outline:2px solid #d6b475;outline-offset:2px}';
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.className = 'ck';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Бисквитки');
    box.innerHTML =
      '<p>Бисквитки за статистика</p>' +
      '<button type="button" class="n">Отказвам</button>' +
      '<button type="button" class="y">Приемам</button>';
    document.body.appendChild(box);

    function decide(yes) {
      try { localStorage.setItem(KEY, yes ? 'yes' : 'no'); } catch (e) {}
      update(yes);
      box.remove();
    }
    box.querySelector('.y').addEventListener('click', function () { decide(true); });
    box.querySelector('.n').addEventListener('click', function () { decide(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();
})();
