# Wersja 1 „Kobalt” — miejsca na grafiki z Higgsfield AI

Strona jest kompletna bez tych grafik: w każdym miejscu jest zastępnik z CSS/inline SVG.
Każde miejsce ma atrybut `data-hf-slot="…"` i komentarz `<!-- HF: slot → plik -->` tuż nad nim.

Paleta (do promptów): granat `#0F1A2B` / prawie czarny `#060A12`, kobalt `#2F4BFF`, jasny kobalt `#7D90FF`,
chłodna biel `#F4F6F8`, akcent zieleni `#34D399` (oszczędnie). Klimat: spokojny, techniczny, nocny, precyzyjny.

Zasady dla wszystkich obrazów: bez tekstu, liter, cyfr, logo i znaków marek; bez rozpoznawalnych produktów
(np. jabłka na laptopie); twarze nie na pierwszym planie. Eksport do WebP (jakość ~80), sRGB.
Ciemne motywy obrazów działają w obu motywach strony, bo wszystkie sloty stoją na ciemnym tle.

| Slot | Plik | Proporcje / wymiary | Gdzie |
|---|---|---|---|
| `start-hero-visual` | `assets/img/start-hero.webp` (+ opcjonalnie `start-hero.mp4`) | 4:5, 1200×1500 | `index.html` → `.hero-art .hf-stage` |
| `uslugi-hero` | `assets/img/uslugi-hero.webp` | 4:3, 1600×1200 | `uslugi.html` → `.phero .hf-fig` |
| `ipbox-hero` | `assets/img/ipbox-hero.webp` | 4:3, 1600×1200 | `ip-box.html` → `.phero .hf-fig` |
| `o-firmie-hero` | `assets/img/o-firmie-hero.webp` | 4:3, 1600×1200 | `o-firmie.html` → `.phero .hf-fig` |
| `og-image` | `assets/img/og-image.jpg` | 1200×630 | `<meta property="og:image">` we wszystkich `*.html` |

Uwaga: na ekranach < 900 px figury w page hero mają proporcje 16:9 (`object-fit:cover`), więc ważne elementy
kompozycji trzymaj w środkowym pasie kadru.

---

## 1. `start-hero-visual` — scena za panelem „rozliczenie…log” (Start)

- **Plik:** `assets/img/start-hero.webp`, 1200×1500 (4:5). Panel IDE zasłania środek; widoczne są głównie krawędzie
  (ok. 28 px ramki na desktopie) i prawy górny róg. Obraz ma być ciemny, z kobaltowym światłem, bez detali w środku.
- **Gdzie:** `index.html`, `<div class="hf-stage" data-hf-slot="start-hero-visual">` wewnątrz `.hero-art`.
- **Podmiana:** zastąp `<svg …>…</svg>` wewnątrz `.hf-stage` obrazem (gradient tła i siatka z CSS mogą zostać pod spodem
  albo usuń `::before`, jeśli siatka koliduje):

```html
<!-- HF: start-hero-visual → assets/img/start-hero.webp -->
<div class="hf-stage" data-hf-slot="start-hero-visual" aria-hidden="true">
  <img src="assets/img/start-hero.webp" alt="" width="1200" height="1500" loading="eager" decoding="async">
</div>
```

Opcjonalnie wyłączenie siatki: `.hero-art .hf-stage:has(img,video)::before{display:none}`.
Jeśli ramka ma być wyraźniejsza, zwiększ `.hero-art{padding:28px}` do np. `40px`.

- **Prompt:**
  > Dark abstract night workspace atmosphere, deep navy blue (#0F1A2B) background, soft cobalt blue (#2F4BFF) light
  > glowing from the top right corner, faint thin geometric grid lines and diagonal chevron-shaped light streaks,
  > out-of-focus reflections of a computer monitor glow on a matte desk surface, very shallow depth of field,
  > cinematic, minimal, calm, premium fintech mood, center of the frame darker and empty, vertical 4:5 composition,
  > photorealistic, subtle film grain
- **Negative prompt:**
  > text, letters, numbers, code, logo, watermark, brand, keyboard close-up with legible keys, people, faces, hands,
  > bright white background, neon pink, purple, orange, clutter, busy details in the center, lens flare overload, low quality

### Wariant wideo (5 s, pętla) — `assets/img/start-hero.mp4`

- 1080×1350 (4:5), H.264, bez dźwięku, ≤ 2 MB, pierwsza i ostatnia klatka identyczne (płynna pętla).
- **Prompt ruchu:**
  > Slow, seamless loop: the cobalt light in the top right gently breathes (brightness rises and falls by ~15%),
  > thin diagonal light streaks drift slowly from left to right, faint grid lines shimmer subtly. Static camera,
  > no cuts, no zoom, no objects appearing. Calm, hypnotic, 5 seconds, loopable.
- **Negative:** camera shake, fast motion, flicker, strobe, text, people, sudden changes.
- **Podmiana** (obraz `.webp` zostaje jako `poster`; przy `prefers-reduced-motion` wideo się nie odtwarza):

```html
<div class="hf-stage" data-hf-slot="start-hero-visual" aria-hidden="true">
  <video src="assets/img/start-hero.mp4" poster="assets/img/start-hero.webp" muted loop playsinline autoplay preload="metadata"></video>
</div>
```

```css
@media (prefers-reduced-motion:reduce){ .hf-stage video{display:none} .hf-stage{background:url("../img/start-hero.webp") center/cover} }
```

---

## 2. `uslugi-hero` — figura w page hero Usług

- **Plik:** `assets/img/uslugi-hero.webp`, 1600×1200 (4:3).
- **Gdzie:** `uslugi.html`, `<figure class="hf-fig" data-hf-slot="uslugi-hero">`.
- **Podmiana:** zastąp cały `<svg …>…</svg>` w figurze:

```html
<!-- HF: uslugi-hero → assets/img/uslugi-hero.webp -->
<figure class="hf-fig" data-hf-slot="uslugi-hero">
  <img src="assets/img/uslugi-hero.webp" alt="Biurko z laptopem, segregatorem dokumentów i kluczykiem do samochodu w chłodnym, granatowym świetle" width="1600" height="1200" loading="eager" decoding="async">
</figure>
```
(usuń `aria-hidden="true"` z figury, skoro obraz ma opis `alt`).

- **Prompt:**
  > Top-down flat lay on a dark navy matte desk: a closed slim silver laptop without any logo, a neat stack of plain
  > paper documents with a blank cover sheet, a generic car key fob without branding, a fountain pen and a small
  > calculator with blank keys, soft cobalt blue rim light from the upper right, deep shadows, premium minimal
  > accounting and finance mood, color palette navy #0F1A2B, cobalt #2F4BFF, cool white, photorealistic, 4:3,
  > main objects grouped in the center
- **Negative prompt:**
  > text, readable documents, numbers, logos, brand names, car brand emblem, apple logo, people, faces, hands,
  > warm orange light, wood texture, clutter, money banknotes, coins, low quality, distortion

---

## 3. `ipbox-hero` — figura w page hero IP Box

- **Plik:** `assets/img/ipbox-hero.webp`, 1600×1200 (4:3).
- **Gdzie:** `ip-box.html`, `<figure class="hf-fig" data-hf-slot="ipbox-hero">`.
- **Podmiana:**

```html
<!-- HF: ipbox-hero → assets/img/ipbox-hero.webp -->
<figure class="hf-fig" data-hf-slot="ipbox-hero">
  <img src="assets/img/ipbox-hero.webp" alt="Abstrakcyjne linie kodu na ciemnym ekranie w kobaltowym świetle" width="1600" height="1200" loading="eager" decoding="async">
</figure>
```

- **Prompt (stylizowany):**
  > Macro shot of a dark computer screen showing abstract blurred colorful horizontal bars resembling lines of source
  > code (no readable characters), one highlighted line glowing cobalt blue (#2F4BFF), soft bokeh, deep navy
  > background (#0F1A2B), subtle green accent (#34D399) on a few bars, a translucent glass shield shape floating
  > slightly in front symbolising protected intellectual property, cinematic, minimal, high-end tech illustration,
  > photorealistic, 4:3
- **Negative prompt:**
  > readable text, letters, numbers, real code, logos, brand names, people, faces, hands, padlock clipart,
  > red, orange, purple neon, cluttered UI, low quality

---

## 4. `o-firmie-hero` — figura w page hero O firmie

- **Plik:** `assets/img/o-firmie-hero.webp`, 1600×1200 (4:3).
- **Gdzie:** `o-firmie.html`, `<figure class="hf-fig" data-hf-slot="o-firmie-hero">`.
- **Podmiana:**

```html
<!-- HF: o-firmie-hero → assets/img/o-firmie-hero.webp -->
<figure class="hf-fig" data-hf-slot="o-firmie-hero">
  <img src="assets/img/o-firmie-hero.webp" alt="Nowoczesne biuro wieczorem, dwie osoby przy biurku widziane z daleka" width="1600" height="1200" loading="eager" decoding="async">
</figure>
```

- **Prompt:**
  > Modern minimal office in the evening, large window with city lights blurred in the background, two neutral
  > people seen from behind and from a distance working together at a desk with monitors (screens glowing soft
  > blue, no readable content), cool navy (#0F1A2B) and cobalt blue (#2F4BFF) lighting, calm professional
  > atmosphere, clean desk, plants, shallow depth of field, photorealistic, 4:3, people small in the frame
- **Negative prompt:**
  > faces visible, close-up portraits, text, logos, brand names on monitors or laptops, readable screens,
  > crowded office, warm yellow light, messy desk, stock photo smiling handshake, low quality, distorted hands

---

## 5. `og-image` — obraz udostępniania (1200×630)

- **Obecnie:** `assets/img/og-image.png` — wygenerowany zastępnik (logo + hasło na granatowym tle z siatką).
- **Docelowo:** `assets/img/og-image.jpg` (JPEG, nie WebP — część serwisów społecznościowych nie obsługuje WebP w og:image).
  Tło generujemy w Higgsfield, a logo i hasło nakładamy w edytorze (Higgsfield ma generować obraz BEZ tekstu i logo).
  Lewa połowa kadru ma zostać spokojna i ciemna pod logo i hasło.
- **Gdzie:** w `<head>` każdej strony:

```html
<!-- HF: og-image → assets/img/og-image.jpg (na produkcji podać bezwzględny URL) -->
<meta property="og:image" content="https://ksiegowoscit.pl/assets/img/og-image.jpg" data-hf-slot="og-image">
```
(w podglądzie zostaje ścieżka względna; na produkcji og:image musi być pełnym adresem URL).

- **Prompt:**
  > Wide 1200x630 dark navy (#0F1A2B) abstract background, cobalt blue (#2F4BFF) glow in the right third,
  > thin luminous diagonal chevron lines on the right side, faint technical grid, left half calm, dark and empty
  > for overlay text, premium minimal fintech banner, subtle grain
- **Negative prompt:**
  > text, letters, numbers, logo, watermark, people, faces, busy left side, purple, pink, orange, low quality
