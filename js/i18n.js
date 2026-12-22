/* ============================================================
   Jerome Han — site script
   - language toggle (KO / EN): paired .lang-ko / .lang-en elements
   - theme toggle (light / dark), defaults to the system setting
   - scroll reveal for .reveal elements
   - project filter on the home page
   ============================================================ */
(function () {
  var root = document.documentElement;
  var LANG = 'jh-lang', THEME = 'jh-theme';

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---- language ---- */
  function lang() { var v = get(LANG); return (v === 'en' || v === 'ko') ? v : 'ko'; }
  function applyLang(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    set(LANG, l);
    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang-btn') === l ? 'true' : 'false');
    }
  }

  /* ---- theme ---- */
  function systemDark() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches; }
  function theme() { var v = get(THEME); return (v === 'dark' || v === 'light') ? v : (systemDark() ? 'dark' : 'light'); }
  function applyTheme(t, save) {
    root.setAttribute('data-theme', t);
    if (save) set(THEME, t);
    var b = document.querySelector('[data-theme-btn]');
    if (b) b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  // Run early (script is in <head>) to avoid a flash.
  root.classList.add('js');
  applyLang(lang());
  applyTheme(theme(), false);

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(lang());
    applyTheme(theme(), false);

    var lb = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < lb.length; i++) {
      lb[i].addEventListener('click', function () { applyLang(this.getAttribute('data-lang-btn')); });
    }
    var tb = document.querySelector('[data-theme-btn]');
    if (tb) tb.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });

    /* ---- scroll reveal ---- */
    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }

    /* ---- project filter ---- */
    var fb = document.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('.cards [data-cat]');
    fb.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        fb.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        cards.forEach(function (c) {
          var show = f === 'all' || (' ' + c.getAttribute('data-cat') + ' ').indexOf(' ' + f + ' ') >= 0;
          c.hidden = !show;
          if (show) c.classList.add('in');
        });
      });
    });
  });
})();
