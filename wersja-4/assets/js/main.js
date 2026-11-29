/* Księgowość IT — wersja 4. Strona działa bez JS; skrypt tylko dodaje wygodę. */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  /* Menu mobilne (<details>): zamknij po kliknięciu w link, Escape lub klik poza panelem */
  var menu = document.querySelector(".menu");
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) menu.removeAttribute("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.hasAttribute("open")) {
        menu.removeAttribute("open");
        var s = menu.querySelector("summary");
        if (s) s.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (menu.hasAttribute("open") && !menu.contains(e.target)) menu.removeAttribute("open");
    });
  }

  /* Kopiowanie e-maila / telefonu do schowka */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.querySelector("span");
    var original = label ? label.textContent : "";
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () {
        btn.setAttribute("data-done", "");
        if (label) label.textContent = "Skopiowano";
        var live = document.getElementById("copy-status");
        if (live) live.textContent = "Skopiowano do schowka: " + text;
        setTimeout(function () {
          btn.removeAttribute("data-done");
          if (label) label.textContent = original;
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { if (fallbackCopy(text)) done(); });
      } else if (fallbackCopy(text)) {
        done();
      }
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
