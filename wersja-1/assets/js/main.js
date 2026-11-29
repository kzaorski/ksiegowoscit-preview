/* Księgowość IT — wersja 1. Menu mobilne + kopiowanie danych kontaktowych.
   Strona działa bez JS: menu jest wtedy widoczne zawsze, przyciski „kopiuj” są ukryte. */
(function () {
  var top = document.getElementById('top');
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');

  function setOpen(o) {
    top.classList.toggle('open', o);
    btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    btn.textContent = o ? 'zamknij' : 'menu';
  }
  if (top && btn && nav) {
    btn.addEventListener('click', function () { setOpen(!top.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && top.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) setOpen(false); });
  }

  function selectText(el) {
    var r = document.createRange();
    r.selectNodeContents(el);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }

  document.querySelectorAll('.copy').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      var target = b.parentNode.querySelector('a, .v');
      var done = function (txt) {
        b.textContent = txt;
        setTimeout(function () { b.textContent = label; }, 1800);
      };
      var fallback = function () { if (target) selectText(target); done('zaznaczono'); };
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(v).then(function () { done('skopiowano'); }, fallback);
        } else { fallback(); }
      } catch (e) { fallback(); }
    });
  });
})();

/* Higgsfield: przy ograniczonym ruchu wideo w tle się nie odtwarza */
(function () {
  var mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!mq || !mq.matches) return;
  var vids = document.querySelectorAll("video[autoplay]");
  for (var i = 0; i < vids.length; i++) { vids[i].removeAttribute("autoplay"); vids[i].pause(); }
})();
