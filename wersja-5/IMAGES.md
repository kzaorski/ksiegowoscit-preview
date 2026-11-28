# Wersja 5 „Terminal” — miejsca na grafiki z Higgsfield AI

Strona wygląda kompletnie bez tych plików: każdy slot ma zastępnik z CSS albo inline SVG.
Sloty są oznaczone atrybutem `data-hf-slot="…"` i komentarzem `<!-- HF: nazwa → plik -->`.

Wspólne zasady dla wszystkich promptów: paleta grafit-granat (#0f1420), ciepły bursztyn (#f5b14c) i chłodny cyjan (#62d2df), styl filmowy i low-key, bez tekstu, logo, marek i czytelnego kodu.
Po wygenerowaniu wideo kompresuj do H.264 MP4 (bez dźwięku, ok. 1,5–3 MB), a obrazy do WebP (jakość ~78).

---

## 1. `hero-loop`: tło hero na stronie Start (wideo + poster)

- **Pliki docelowe:** `assets/img/hero-loop.mp4` (5 s, zapętlone, bez dźwięku) + `assets/img/hero-loop.webp` (poster = pierwsza klatka)
- **Wymiary:** 1920×1080 (16:9), poster 1920×1080. Kadr jest przycinany przez `object-fit: cover`. Lewa część jest ciemniejsza, bo leży pod nią terminal z tekstem: trzymaj ją spokojną, bez jasnych punktów.
- **Gdzie:** `index.html` → `section.hero > div.hero-media[data-hf-slot="hero-loop"]`
- **Kontrast:** `.hero-scrim` (gradient 82% → 30% krycia granatu) zostaje nad mediami. Nie usuwaj go. Jeśli wideo wyjdzie jasne, podnieś krycie w `.hero-scrim` w `assets/css/style.css`.

**Podmiana:** zawartość `div.hero-media` (cztery `div.ph`) zamień na:

```html
<!-- HF: hero-loop → assets/img/hero-loop.mp4 (+ poster assets/img/hero-loop.webp) -->
<div class="hero-media" data-hf-slot="hero-loop" aria-hidden="true">
  <video class="hero-video" autoplay muted loop playsinline preload="metadata"
         poster="assets/img/hero-loop.webp">
    <source src="assets/img/hero-loop.mp4" type="video/mp4">
  </video>
  <div class="ph ph-scan"></div>
</div>
```

```css
/* przy ograniczonym ruchu: tylko poster, bez odtwarzania */
@media (prefers-reduced-motion: reduce) {
  .hero-video { display: none; }
  .hero-media { background: #0b101b url("../img/hero-loop.webp") center / cover no-repeat; }
}
```

oraz w `assets/js/main.js` (opcjonalnie, dla pewności):

```js
var hv = document.querySelector(".hero-video");
if (hv && reduce) { hv.removeAttribute("autoplay"); hv.pause(); }
```

Wariant bez wideo (sam obraz): `<img src="assets/img/hero-loop.webp" alt="" width="1920" height="1080" fetchpriority="high">` w miejsce `<video>`.

**Prompt (wideo, EN):**

> Cinematic low-key shot of a software developer's desk at night, no person visible. Two out-of-focus monitors glow softly in the background, casting warm amber light from the left and cool cyan light from the right onto a dark graphite-navy room. Shallow depth of field, heavy bokeh, gentle haze in the air, subtle reflections on a matte desk surface, a mechanical keyboard barely visible in the dark foreground. Moody, calm, premium, anamorphic lens look, film grain, deep shadows, color palette dark navy #0f1420, amber #f5b14c, cyan #62d2df. The left third of the frame stays dark and empty. Seamless 5-second loop.

**Prompt ruchu (motion):**

> Very slow push-in (dolly forward about 3%), bokeh lights drift and breathe gently, faint dust particles float through the light beams, monitor glow flickers subtly. No cuts, no camera shake, first and last frame match for a seamless loop.

**Negative prompt:**

> text, letters, readable code, numbers, UI, logos, brand names, Apple logo, watermark, people, faces, hands, bright daylight, overexposed, saturated neon green, pure black crush, clutter, fast motion, camera shake, cuts

---

## 2. `ipbox-abstract`: ilustracja na stronie IP Box

- **Plik docelowy:** `assets/img/ipbox-abstract.webp`
- **Wymiary:** 1600×1200 (4:3), wyświetlane do ok. 600×450
- **Gdzie:** `ip-box.html` → `figure.ipbox-visual[data-hf-slot="ipbox-abstract"]` (teraz zawiera inline SVG: izometryczny „sześcian” na siatce)

**Podmiana:** inline `<svg>…</svg>` wewnątrz figury zamień na:

```html
<!-- HF: ipbox-abstract → assets/img/ipbox-abstract.webp -->
<figure class="ipbox-visual" data-hf-slot="ipbox-abstract" style="margin:0">
  <img src="assets/img/ipbox-abstract.webp" alt="" width="1600" height="1200" loading="lazy">
</figure>
```

CSS nie wymaga zmian (`.ipbox-visual img { object-fit: cover }` już jest).

**Prompt (obraz, EN):**

> Abstract cinematic 3D render symbolizing intellectual property in software: a translucent glass cube floating in a dark graphite-navy void, inside it a delicate glowing lattice of thin light lines and nodes, like a crystallized idea. Warm amber light emanates from the core, cool cyan rim light on the edges, soft volumetric haze, subtle reflections on a dark glossy floor, shallow depth of field. Minimal, elegant, low-key, premium, palette #0f1420, #f5b14c, #62d2df. Generous dark negative space.

**Negative prompt:**

> text, letters, numbers, percent sign, readable code, logos, brands, watermark, people, padlock icon, cartoon, clip art, flat vector, bright background, neon green, oversaturated, busy composition

---

## 3. `page-head`: delikatne tło nagłówków podstron

- **Plik docelowy:** `assets/img/page-head.webp`
- **Wymiary:** 2400×600 (4:1), lekki plik (< 150 KB)
- **Gdzie:** wszystkie podstrony poza Start, RODO i 404 → `section.page-head > div.ph-layer[data-hf-slot="page-head"]` (teraz: gradienty bursztyn/cyjan + siatka w `::before` / `::after`)

**Podmiana:** HTML zostaje bez zmian. W `assets/css/style.css` dopisz:

```css
.page-head .ph-layer {
  background: url("../img/page-head.webp") right center / cover no-repeat;
  opacity: .55;
}
.page-head .ph-layer::before { opacity: .6; }   /* zostaw lekką poświatę dla spójności */
@media (prefers-color-scheme: light) {
  .page-head .ph-layer { opacity: .18; }
}
```

**Prompt (obraz, EN):**

> Ultra-wide cinematic abstract background, dark graphite-navy, soft blurred streaks of light like reflections of monitor screens on glass at night, warm amber glow on the far right bottom, cool cyan glow on the far right top, the left 60% of the frame almost completely dark and smooth. Long exposure feel, fine film grain, gentle haze, minimal, low contrast, palette #0f1420, #f5b14c, #62d2df.

**Negative prompt:**

> text, letters, readable code, numbers, logos, brands, watermark, people, objects in focus, hard edges, bright areas on the left, neon green, oversaturated, noise artifacts

---

## 4. `og-image`: obraz do udostępnień (Open Graph)

- **Plik docelowy:** `assets/img/og-image.webp` (lub `.jpg` dla zgodności z większością serwisów)
- **Wymiary:** 1200×630
- **Gdzie:** `index.html`, w `<head>` jest zakomentowany tag z `data-hf-slot="og-image"`. Po wygenerowaniu odkomentuj go i podaj **adres bezwzględny** (wymóg Open Graph), np.:

```html
<meta property="og:image" content="https://ksiegowoscit.pl/assets/img/og-image.jpg" data-hf-slot="og-image">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
```

Wygeneruj samo tło, a logo (oryginalny `assets/img/logo.png`, białe) i ewentualny napis nałóż w edytorze po lewej stronie. Generator nie może rysować logo.

**Prompt (obraz, EN):**

> Cinematic low-key background for a social media card, a night-time developer workspace reduced to abstract light: out-of-focus monitor glow in warm amber on the right and cool cyan in the upper right, deep graphite-navy shadows, soft haze, faint thin grid lines fading into darkness, the left half of the frame dark and clean for overlaying a logo. Premium, calm, minimal, palette #0f1420, #f5b14c, #62d2df.

**Negative prompt:**

> text, letters, readable code, numbers, logos, brands, watermark, people, faces, bright left side, neon green, oversaturated, clutter
