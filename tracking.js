/* Hub Advance Solutions — medição para anúncios (só depois de a pessoa aceitar) */
(function () {
  /* PREENCHER depois de criar os IDs. Se ficarem vazios, nada é carregado. */
  var PIXEL_ID = '1449584736826546';   /* ID do pixel da Meta (só números) */
  var GA4_ID = 'G-YX6SPZ10E8';     /* ID de medição do GA4, ex.: G-XXXXXXXXXX */

  var KEY = 'tf-consent';
  var started = false;

  function getConsent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function course() {
    var p = location.pathname;
    if (p.indexOf('iniciantes') > -1) return 'Iniciantes';
    if (p.indexOf('aperfeicoamento') > -1) return 'Aperfeiçoamento';
    return 'Geral';
  }

  function start() {
    if (started) return; started = true;

    if (PIXEL_ID) {
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', PIXEL_ID);
      fbq('track', 'PageView');
      if (course() !== 'Geral') fbq('track', 'ViewContent', { content_name: course(), content_category: 'Curso' });
    }

    if (GA4_ID) {
      var g = document.createElement('script'); g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID; document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', GA4_ID);
    }
  }

  /* Clique no botão do WhatsApp = conversa iniciada */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
    if (!a || getConsent() !== 'granted') return;
    if (window.fbq) fbq('track', 'Contact', { content_name: course() });
    if (window.gtag) gtag('event', 'generate_lead', { method: 'whatsapp', content_name: course() });
  }, true);

  /* Aviso de cookies com Aceitar / Recusar */
  var bar = document.getElementById('tf-ck');
  var yes = document.getElementById('tf-ck-yes');
  var no = document.getElementById('tf-ck-no');
  var c = getConsent();
  if (c === 'granted') start();
  if (bar && !c) bar.classList.add('on');
  if (yes) yes.addEventListener('click', function () { setConsent('granted'); if (bar) bar.classList.remove('on'); start(); });
  if (no) no.addEventListener('click', function () { setConsent('denied'); if (bar) bar.classList.remove('on'); });
})();
