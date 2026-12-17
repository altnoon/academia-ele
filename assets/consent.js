/* Google Analytics 4 (G-ZR5FE5YLG3) with Consent Mode v2.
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
  }

  if (choice === 'yes') { update(true); return; }
  if (choice === 'no') { return; }

  function show() {
    var css = document.createElement('style');
    css.textContent =
      '.ck{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:90;' +
      'width:min(640px,calc(100% - 32px));display:flex;align-items:center;gap:18px;padding:16px 18px 16px 22px;' +
      'background:#10284a;color:#efe9dd;border:1px solid rgba(214,180,117,.45);box-shadow:0 18px 50px rgba(5,12,24,.45);' +
      'font:300 15px/1.5 Jost,system-ui,sans-serif}' +
      '.ck p{margin:0;flex:1}' +
      '.ck .b{display:flex;gap:8px;flex:none}' +
      '.ck button{font:inherit;font-size:14px;letter-spacing:.03em;padding:9px 16px;cursor:pointer;border:1px solid rgba(214,180,117,.6);background:transparent;color:#efe9dd}' +
      '.ck button.y{background:#d6b475;border-color:#d6b475;color:#10284a;font-weight:500}' +
      '.ck button:focus-visible{outline:2px solid #d6b475;outline-offset:2px}' +
      '@media(max-width:560px){.ck{flex-direction:column;align-items:stretch;gap:12px}.ck .b button{flex:1}}';
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.className = 'ck';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Бисквитки');
    box.innerHTML =
      '<p>Използваме бисквитки за анонимна статистика, за да подобряваме сайта.</p>' +
      '<div class="b"><button type="button" class="n">Отказвам</button>' +
      '<button type="button" class="y">Приемам</button></div>';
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
