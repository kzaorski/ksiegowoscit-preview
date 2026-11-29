/* Księgowość IT — wersja 7 „Księga”. Tylko kopiowanie danych kontaktowych.
   Bez JS strona działa w całości: menu jest zwykłą listą linków, przyciski „kopiuj” są ukryte. */
(function () {
  document.documentElement.classList.add('js');
  function select(el) {
    var r = document.createRange();
    r.selectNodeContents(el);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
  document.querySelectorAll('.copy').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var target = b.parentNode.querySelector('a');
      function done(t) { b.textContent = t; setTimeout(function () { b.textContent = label; }, 1800); }
      function fallback() { if (target) select(target); done('zaznaczono'); }
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () { done('skopiowano'); }, fallback);
        } else { fallback(); }
      } catch (e) { fallback(); }
    });
  });
})();
