/* Cookie-Einwilligung + Google Analytics (lädt GA erst nach Zustimmung) */
(function () {
  var GA_ID = 'G-QKZPZ89E3S';
  var KEY = 'imh-consent'; // 'granted' | 'denied'

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded) return;
    gaLoaded = true;
    window['ga-disable-' + GA_ID] = false;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  function removeGACookies() {
    window['ga-disable-' + GA_ID] = true;
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid') {
        domains.forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  var css =
    '#imh-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
    'background:#fff;color:#171717;border:1px solid #e5e5e5;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.18);' +
    'padding:18px 20px;font:14px/1.5 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
    '#imh-cookie p{margin:0 0 14px}#imh-cookie a{color:#dc2626;text-decoration:underline}' +
    '#imh-cookie .b{display:flex;gap:10px;flex-wrap:wrap}' +
    '#imh-cookie button{flex:1 1 140px;padding:10px 14px;border-radius:10px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;border:1px solid #d4d4d4;background:#fff;color:#171717}' +
    '#imh-cookie button.a{background:#dc2626;border-color:#dc2626;color:#fff}';

  function showBanner() {
    if (document.getElementById('imh-cookie')) return;
    if (!document.getElementById('imh-cookie-css')) {
      var st = document.createElement('style');
      st.id = 'imh-cookie-css';
      st.textContent = css;
      document.head.appendChild(st);
    }
    var box = document.createElement('div');
    box.id = 'imh-cookie';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie');
    var en = /^en/i.test(document.documentElement.lang || '');
    box.innerHTML = en
      ? '<p><strong>May we count visits?</strong><br>With your consent we use Google Analytics to see how many people visit this website and which pages they use. ' +
        'This sets cookies and transfers data to Google. You can change your choice at any time via “Cookie settings” at the bottom of the page. ' +
        '<a href="/datenschutz/">Privacy policy</a></p>' +
        '<div class="b"><button type="button" data-c="denied">Necessary only</button>' +
        '<button type="button" class="a" data-c="granted">Accept</button></div>'
      : '<p><strong>Dürfen wir Besuche zählen?</strong><br>Mit Ihrer Zustimmung nutzen wir Google Analytics, um zu sehen, wie viele Besucher die Website hat und welche Seiten genutzt werden. ' +
        'Dabei werden Cookies gesetzt und Daten an Google übertragen. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ unten auf der Seite ändern. ' +
        '<a href="/datenschutz/">Datenschutzerklärung</a></p>' +
        '<div class="b"><button type="button" data-c="denied">Nur notwendige</button>' +
        '<button type="button" class="a" data-c="granted">Akzeptieren</button></div>';
    box.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-c');
      if (!v) return;
      setChoice(v);
      box.parentNode.removeChild(box);
      if (v === 'granted') loadGA(); else removeGACookies();
    });
    document.body.appendChild(box);
  }

  window.imhCookieSettings = function () {
    var old = document.getElementById('imh-cookie');
    if (old) old.parentNode.removeChild(old);
    showBanner();
    return false;
  };

  function init() {
    var c = getChoice();
    if (c === 'granted') loadGA();
    else if (c !== 'denied') showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Google-Maps-Karte: lädt erst nach Klick (2-Klick-Lösung) */
(function () {
  var SRC = 'https://www.google.com/maps?q=' + encodeURIComponent('IMH IT Man Helper, Sachsenfeld 4, 20097 Hamburg') + '&output=embed';
  var KEY = 'imh-maps';
  function load(el) {
    var f = document.createElement('iframe');
    f.src = SRC; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.title = 'Google Maps – Sachsenfeld 4, 20097 Hamburg';
    f.setAttribute('allowfullscreen', '');
    f.style.cssText = 'border:0;width:100%;height:100%;display:block';
    el.innerHTML = ''; el.appendChild(f);
  }
  function init() {
    var maps = document.querySelectorAll('.imh-map');
    if (!maps.length) return;
    var remembered = false;
    try { remembered = localStorage.getItem(KEY) === '1'; } catch (e) {}
    maps.forEach(function (el) {
      el.style.cssText = 'position:relative;height:' + (parseInt(el.getAttribute('data-h'),10) || 260) + 'px;border-radius:16px;overflow:hidden;background:#1a1a1a;border:1px solid #333';
      if (remembered) { load(el); return; }
      var en = /^en/i.test(document.documentElement.lang || '');
      el.innerHTML =
        '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px;text-align:center;color:#d4d4d4;font:13px/1.5 Inter,system-ui,sans-serif">' +
        '<div style="font-size:28px;color:#D61F26">&#x1F4CD;</div>' +
        '<div><strong style="color:#fff">Sachsenfeld 4, 20097 Hamburg</strong><br>' +
        (en ? 'Loading the map transfers data (e.g. your IP address) to Google.' : 'Beim Laden der Karte werden Daten (z.&nbsp;B. Ihre IP-Adresse) an Google übertragen.') +
        ' <a href="/datenschutz/" style="color:#fff;text-decoration:underline">' + (en ? 'Privacy policy' : 'Datenschutz') + '</a></div>' +
        '<button type="button" style="background:#D61F26;color:#fff;border:0;border-radius:10px;padding:9px 16px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer">' + (en ? 'Show map' : 'Karte anzeigen') + '</button>' +
        '<label style="font-size:12px;cursor:pointer"><input type="checkbox" style="vertical-align:middle;margin-right:5px">' + (en ? 'Always load maps' : 'Karten immer laden') + '</label></div>';
      el.querySelector('button').addEventListener('click', function () {
        if (el.querySelector('input').checked) { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
        load(el);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* E-Mail-Links: Adresse zusätzlich in die Zwischenablage kopieren und Hinweis zeigen,
   damit auch ohne eingerichtetes E-Mail-Programm etwas passiert. */
(function () {
  function toast(text) {
    var el = document.getElementById('imh-mail-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'imh-mail-toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:92vw;background:#0D0D0D;color:#fff;font:600 13px/1.4 system-ui,sans-serif;padding:12px 16px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.25);border:1px solid #D61F26;text-align:center';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.style.display = 'block';
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.style.display = 'none'; }, 5000);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a) return;
    var addr = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
    var en = (document.documentElement.lang || '').indexOf('en') === 0;
    var msg = en
      ? 'E-mail address copied: ' + addr + ' – if no mail app opens, just paste it into your e-mail.'
      : 'E-Mail-Adresse kopiert: ' + addr + ' – falls sich kein E-Mail-Programm öffnet, einfach in Ihr Postfach einfügen.';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(function () { toast(msg); }, function () { toast(addr); });
      } else { toast(addr); }
    } catch (err) { toast(addr); }
  });
})();

/* Kundenkontakte messen: Anruf-, WhatsApp- und E-Mail-Klicks als GA4-Ereignis "generate_lead" (nur nach Zustimmung) */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || typeof window.gtag !== 'function') return;
    var h = a.getAttribute('href') || '';
    var method = /^tel:/i.test(h) ? 'anruf' : /wa\.me\//i.test(h) ? 'whatsapp' : /^mailto:/i.test(h) ? 'email' : null;
    if (!method) return;
    window.gtag('event', 'generate_lead', { method: method, page_path: location.pathname });
  }, true);
})();
