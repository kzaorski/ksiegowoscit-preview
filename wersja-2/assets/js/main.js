/* Księgowość IT — wersja 2. Strona działa bez JS; skrypt dodaje tylko wygodę. */
(function () {
  "use strict";

  // 1. Kopiowanie do schowka: <button class="copy" data-copy="tekst">
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  document.querySelectorAll(".copy[data-copy], .copy[data-copy-from]").forEach(function (btn) {
    btn.hidden = false;
    var label = btn.querySelector(".copy-label");
    var original = label ? label.textContent : "";
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text) {
        var src = document.getElementById(btn.getAttribute("data-copy-from"));
        text = src ? src.innerText.trim() : "";
      }
      var done = function () {
        btn.setAttribute("data-copied", "");
        if (label) label.textContent = "Skopiowano";
        setTimeout(function () {
          btn.removeAttribute("data-copied");
          if (label) label.textContent = original;
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      } else { fallbackCopy(text); done(); }
    });
  });

  // 2. Menu mobilne (<details>): zamknij po wyborze kotwicy i klawiszem Esc
  var menu = document.querySelector(".mobilebar details");
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) menu.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
  }

  // 3. „Na tej stronie” — podświetlanie bieżącej sekcji
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc ol a[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  var sections = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var visible = {};
  function setActive(id) {
    links.forEach(function (a) {
      var on = a === map[id];
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
    var current = null;
    for (var i = 0; i < sections.length; i++) {
      if (visible[sections[i].id]) { current = sections[i].id; break; }
    }
    if (current) setActive(current);
  }, { rootMargin: "-80px 0px -55% 0px", threshold: 0 });
  sections.forEach(function (s) { io.observe(s); });
  setActive(sections[0] && sections[0].id);
})();
