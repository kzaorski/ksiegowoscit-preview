/* Księgowość IT — wersja 3 „Gabinet”. Ulepszenia progresywne: strona działa bez JS. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  /* --- Menu mobilne (bez JS działa przez :target) --- */
  var nav = document.getElementById('menu');
  var openBtn = document.querySelector('.menu-open');
  var closeBtn = document.querySelector('.menu-close');
  function setMenu(open) {
    if (!nav) return;
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-lock', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var first = nav.querySelector('ul a');
      if (first) first.focus();
    } else if (openBtn) {
      openBtn.focus();
    }
  }
  if (openBtn) {
    openBtn.setAttribute('role', 'button');
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.addEventListener('click', function (e) { e.preventDefault(); setMenu(true); });
  }
  if (closeBtn) {
    closeBtn.setAttribute('role', 'button');
    closeBtn.addEventListener('click', function (e) { e.preventDefault(); setMenu(false); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) setMenu(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1024 && nav && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      document.body.classList.remove('menu-lock');
    }
  });

  /* --- Kopiowanie do schowka --- */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.hidden = false;
    var label = btn.querySelector('.copy-label');
    var original = label ? label.textContent : '';
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function (ok) {
        btn.setAttribute('data-state', ok ? 'ok' : 'err');
        if (label) label.textContent = ok ? 'Skopiowano' : 'Nie udało się';
        var live = document.getElementById('copy-status');
        if (live) live.textContent = ok ? 'Skopiowano: ' + text : 'Nie udało się skopiować';
        setTimeout(function () {
          btn.removeAttribute('data-state');
          if (label) label.textContent = original;
        }, 2200);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });
  });

  /* --- Animacje wejścia --- */
  var items = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
})();

/* Higgsfield: przy ograniczonym ruchu wideo w tle się nie odtwarza */
(function () {
  var mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!mq || !mq.matches) return;
  var vids = document.querySelectorAll("video[autoplay]");
  for (var i = 0; i < vids.length; i++) { vids[i].removeAttribute("autoplay"); vids[i].pause(); }
})();
