/* Księgowość IT — wersja 5 „Terminal”
   Wszystko tu jest dodatkiem: strona działa i jest czytelna bez JS. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Skróty klawiaturowe 1–7 → przełączanie podstron (zakładek) */
  var pages = {};
  document.querySelectorAll("[data-key]").forEach(function (a) {
    pages[a.getAttribute("data-key")] = a.getAttribute("href");
  });
  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.isComposing) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var href = pages[e.key];
    if (href) {
      var current = document.querySelector('.tabs a[aria-current="page"]');
      if (current && current.getAttribute("href") === href) return;
      window.location.href = href;
    }
  });

  /* 2. Kopiowanie e-maila / telefonu do schowka */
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
    return ok ? Promise.resolve() : Promise.reject();
  }
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var p = navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(text) : fallbackCopy(text);
      p.then(function () {
        btn.textContent = "[OK] skopiowano";
        btn.classList.add("is-done");
      }, function () {
        btn.textContent = "zaznacz i skopiuj ręcznie";
      }).then(function () {
        setTimeout(function () { btn.textContent = label; btn.classList.remove("is-done"); }, 2200);
      });
    });
  });

  /* 3. Efekt pisania polecenia w hero (tekst jest w HTML — tu tylko animacja) */
  var typed = document.querySelector("[data-type]");
  if (typed && !reduce) {
    var full = typed.textContent;
    typed.textContent = "";
    typed.setAttribute("aria-hidden", "true");
    var sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = full;
    typed.parentNode.insertBefore(sr, typed);
    var i = 0;
    (function step() {
      i++;
      typed.textContent = full.slice(0, i);
      if (i < full.length) setTimeout(step, 45 + Math.random() * 55);
    })();
  }

  /* 4. Zamknij menu mobilne po kliknięciu poza nim / Esc */
  var mnav = document.querySelector(".mnav");
  if (mnav) {
    document.addEventListener("click", function (e) {
      if (mnav.open && !mnav.contains(e.target)) mnav.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mnav.open) { mnav.open = false; mnav.querySelector("summary").focus(); }
    });
  }
})();

/* Higgsfield: przy ograniczonym ruchu wideo w tle się nie odtwarza */
(function () {
  var mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!mq || !mq.matches) return;
  var vids = document.querySelectorAll("video[autoplay]");
  for (var i = 0; i < vids.length; i++) { vids[i].removeAttribute("autoplay"); vids[i].pause(); }
})();
