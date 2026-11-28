# Wersja 3 „Gabinet” — sloty na grafiki Higgsfield AI

Strona jest kompletna bez zdjęć. Każdy slot ma zastępnik: `figure.ph` (gradient w zieleni, siatka, ziarno z CSS) z abstrakcyjnym inline SVG w środku.
Każdy slot oznaczono atrybutem `data-hf-slot="…"` i komentarzem `<!-- HF: nazwa → assets/img/nazwa.webp -->`.

## Wspólne zasady

- Format: WebP (jakość ok. 78–82), og-image: JPG. Pliki trafiają do `assets/img/`.
- Gradacja kolorów we wszystkich ujęciach: głęboka butelkowa zieleń (#0E3528 / #0A2B21) w cieniach, ciepłe mosiężne światła (#C9A762), chłodna biel papieru (#F3F5F3) w światłach. Niskie nasycenie, miękki kontrast, lekkie ziarno filmowe.
- Bez ludzi na pierwszym planie, bez tekstu, bez logo, bez marek, bez czytelnych ekranów.
- **Jak podmienić zastępnik:** w danym `<figure class="ph …" data-hf-slot="…">` usuń wewnętrzny `<svg>…</svg>` i wstaw `<img>` (CSS już obsługuje `.ph > img`: `position:absolute; inset:0; object-fit:cover`). Zostaw klasę `ph` (zielone tło widać, zanim obraz się wczyta), ale usuń z `<figure>` atrybuty `role="img"` i `aria-label`, bo opis daje teraz `alt`. Jeśli ziarno na zdjęciu przeszkadza, dodaj do `<figure>` klasę `ph--photo` i w `style.css` reguły `.ph--photo::before, .ph--photo::after{display:none}`.

### Wspólny negative prompt (dodaj do każdego)

```
text, letters, numbers, words, watermark, logo, brand names, trademark, signage, readable screen content, UI, faces, people in foreground, hands, cartoon, illustration, 3d render look, CGI, oversaturated, neon, blue cast, purple, HDR halo, lens flare overload, clutter, cheap stock photo look, warm cream background, terracotta, orange, rounded plastic furniture, distorted perspective, low resolution, blurry, jpeg artifacts
```

---

## 1. `hero-start` — Start, główne zdjęcie

- **Plik:** `assets/img/hero-start.webp` (+ opcjonalnie `hero-start-1200.webp` dla telefonów)
- **Wymiary:** 1600 × 2000 px (4:5, pion). Na desktopie kadr wypełnia prawe 5 z 12 kolumn aż do krawędzi ekranu (min. wys. ~760 px), na telefonie jest kadrowany do 4:3 (`object-fit:cover`), więc najważniejsze rzeczy trzymaj w środkowym pasie.
- **Gdzie:** `index.html` → `section.hero figure[data-hf-slot="hero-start"]` (klasa `.hero-media`)
- **Podmiana:**

```html
<!-- HF: hero-start → assets/img/hero-start.webp -->
<figure class="ph hero-media" data-hf-slot="hero-start">
  <img src="assets/img/hero-start.webp"
       srcset="assets/img/hero-start-1200.webp 1200w, assets/img/hero-start.webp 1600w"
       sizes="(min-width: 900px) 42vw, 100vw"
       width="1600" height="2000"
       alt="Spokojne, nowoczesne biuro o zmierzchu: biurko z monitorem, dokumenty i roślina przy dużym oknie"
       fetchpriority="high" decoding="async">
</figure>
```
(Bez `loading="lazy"` — to obraz LCP.)

- **Prompt:**

```
Editorial architectural photograph of a calm, modern private office at dusk, seen from a low three-quarter angle. A large window with dark slim steel mullions shows a soft blue-green twilight sky fading to warm brass on the horizon over a distant low city skyline. On a dark walnut desk: a slim monitor emitting a gentle cool glow (screen content out of focus, unreadable), a neat stack of paper documents, a brass pen, and a tall green potted plant (snake plant) in a matte black pot. Deep bottle-green walls, warm brass desk lamp accent, quiet and premium atmosphere like a modern advisory firm. No people. Shallow depth of field, 35mm lens, f/2.8, natural mixed light, soft contrast, subtle film grain, color graded in deep bottle green and muted brass with cool paper-white highlights. Vertical 4:5 composition with the desk and monitor in the lower-middle third, empty calm space in the upper part.
```

- **Negative prompt:** wspólny (wyżej).

### Wariant wideo (5 s, zapętlone) dla hero

- **Plik:** `assets/img/hero-start.mp4` (H.264, ~1080×1350, bez dźwięku, ≤ 2,5 MB) + `hero-start.webm` opcjonalnie; poster = `hero-start.webp`.
- **Podmiana:**

```html
<figure class="ph hero-media" data-hf-slot="hero-start">
  <video autoplay muted loop playsinline preload="metadata"
         poster="assets/img/hero-start.webp" width="1080" height="1350"
         aria-label="Biuro o zmierzchu, światło monitora delikatnie pulsuje">
    <source src="assets/img/hero-start.webm" type="video/webm">
    <source src="assets/img/hero-start.mp4" type="video/mp4">
  </video>
</figure>
```
CSS: dodaj `.ph > video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1}` oraz `@media (prefers-reduced-motion:reduce){.ph > video{display:none}}` i zostaw pod nim `<img>` z posterem jako zapas, żeby przy ograniczonym ruchu widać było statyczne zdjęcie.

- **Prompt wideo:**

```
5-second seamless loop, cinematic slow push-in (dolly forward about 3%, extremely slow and smooth) on a calm modern private office at dusk. Twilight outside the large steel-framed window slowly deepens, a faint warm brass glow on the horizon breathes gently, the monitor's soft cool light flickers almost imperceptibly across the paper documents on the dark walnut desk, plant leaves move very slightly as if from air conditioning. No people, no text, no camera shake. Static composition, locked-off tripod feel, first and last frame identical for a perfect loop. Photorealistic, editorial, 35mm, shallow depth of field, subtle film grain, graded in deep bottle green and muted brass.
```

- **Negative prompt wideo:** wspólny + `fast motion, camera shake, zoom burst, jump cut, flicker, morphing objects, warping lines, people walking, time-lapse clouds racing`.

---

## 2. `hero-uslugi` — Usługi, szeroki pas pod nagłówkiem

- **Plik:** `assets/img/hero-uslugi.webp`
- **Wymiary:** 2520 × 1080 px (21:9). Na telefonie kadr 4:3 (środek).
- **Gdzie:** `uslugi.html` → `section.page-hero figure[data-hf-slot="hero-uslugi"]` (klasa `.page-hero-media`)
- **Podmiana:**

```html
<!-- HF: hero-uslugi → assets/img/hero-uslugi.webp -->
<figure class="ph page-hero-media" data-hf-slot="hero-uslugi">
  <img src="assets/img/hero-uslugi.webp" width="2520" height="1080"
       sizes="(min-width: 1360px) 1240px, 100vw"
       alt="Uporządkowane dokumenty, segregatory i mosiężne pióro na ciemnym biurku w ciepłym świetle"
       loading="lazy" decoding="async">
</figure>
```

- **Prompt:**

```
Wide editorial still life photograph, overhead at a slight angle, of an orderly accountant's desk: neatly fanned paper documents with blank, unreadable lines, a dark green leather folder, a closed laptop in matte dark grey, a brass fountain pen and a brass paper clip, a small sprig of green leaves. Dark walnut and deep bottle-green surfaces, a single soft beam of warm late-afternoon light falling diagonally across the papers from the right. Lots of calm negative space on the left third. Photorealistic, 50mm, f/4, soft shadows, subtle film grain, color graded in deep bottle green and muted brass with cool paper-white highlights. Ultra-wide 21:9 composition.
```

- **Negative prompt:** wspólny + `readable numbers on documents, calculator close-up, cash, coins, dollar signs`.

---

## 3. `hero-ipbox` — IP Box, abstrakcja: światło na kodzie

- **Plik:** `assets/img/hero-ipbox.webp`
- **Wymiary:** 2520 × 1080 px (21:9). Na telefonie kadr 4:3.
- **Gdzie:** `ip-box.html` → `section.page-hero figure[data-hf-slot="hero-ipbox"]`
- **Podmiana:**

```html
<!-- HF: hero-ipbox → assets/img/hero-ipbox.webp -->
<figure class="ph page-hero-media" data-hf-slot="hero-ipbox">
  <img src="assets/img/hero-ipbox.webp" width="2520" height="1080"
       sizes="(min-width: 1360px) 1240px, 100vw"
       alt="Smuga ciepłego światła na rozmytych liniach kodu i klawiaturze w półmroku"
       loading="lazy" decoding="async">
</figure>
```

- **Prompt:**

```
Abstract editorial macro photograph: a narrow diagonal beam of warm brass-colored light falls across a dark mechanical keyboard and the edge of a monitor showing heavily defocused lines of code (completely unreadable, just soft horizontal bars of pale green and a few warm amber highlights). Deep bottle-green darkness around, fine dust particles visible in the light beam, very shallow depth of field, bokeh. Quiet, intellectual, premium mood. Photorealistic, 100mm macro, f/2, subtle film grain, color graded in deep bottle green and muted brass. Ultra-wide 21:9 composition with the light beam slightly right of center.
```

- **Negative prompt:** wspólny + `readable code, syntax, characters, RGB gaming keyboard, rainbow backlight, matrix effect, hacker hoodie`.

---

## 4. `hero-o-firmie` — O firmie, wnętrze

- **Plik:** `assets/img/hero-o-firmie.webp`
- **Wymiary:** 1600 × 2000 px (4:5, pion). Na telefonie kadr 4:3.
- **Gdzie:** `o-firmie.html` → `section.page-hero figure[data-hf-slot="hero-o-firmie"]` (prawe kolumny 8–12)
- **Podmiana:**

```html
<!-- HF: hero-o-firmie → assets/img/hero-o-firmie.webp -->
<figure class="ph page-hero-media" data-hf-slot="hero-o-firmie">
  <img src="assets/img/hero-o-firmie.webp" width="1600" height="2000"
       sizes="(min-width: 900px) 40vw, 100vw"
       alt="Wnętrze biura: regał z segregatorami, stół spotkań, mosiężna lampa i światło z wysokiego okna"
       loading="lazy" decoding="async">
</figure>
```

- **Prompt:**

```
Editorial interior photograph of a quiet modern advisory office: a deep bottle-green wall with a minimal built-in shelf holding neat rows of plain archive binders (no labels), a small oak meeting table with two simple chairs, a brass pendant lamp glowing softly, tall window on the left casting soft daylight across a polished concrete floor, a large green plant in the corner. Symmetrical one-point perspective, calm and spacious, premium but understated, Swiss modernist feel. No people. Photorealistic, 24mm tilt-shift lens, straight verticals, soft contrast, subtle film grain, color graded in deep bottle green and muted brass with cool paper-white highlights. Vertical 4:5 composition.
```

- **Negative prompt:** wspólny + `labels on binders, books with titles, artwork with text, crowded office, open space with many desks`.

---

## 5. `hero-kontakt` — Kontakt

- **Plik:** `assets/img/hero-kontakt.webp`
- **Wymiary:** 1600 × 2000 px (4:5, pion). Na telefonie kadr 4:3.
- **Gdzie:** `kontakt.html` → `section.page-hero figure[data-hf-slot="hero-kontakt"]`
- **Podmiana:**

```html
<!-- HF: hero-kontakt → assets/img/hero-kontakt.webp -->
<figure class="ph page-hero-media" data-hf-slot="hero-kontakt">
  <img src="assets/img/hero-kontakt.webp" width="1600" height="2000"
       sizes="(min-width: 900px) 40vw, 100vw"
       alt="Biurko z góry: otwarty notes, mosiężne pióro, filiżanka kawy i telefon w smugach światła z okna"
       loading="lazy" decoding="async">
</figure>
```

- **Prompt:**

```
Top-down flat lay editorial photograph on a deep bottle-green linen desk surface: an open blank notebook with cream-white pages, a brass fountain pen placed diagonally, a black ceramic cup of coffee on a saucer, a dark smartphone lying face down, a small green leaf. Soft diagonal stripes of warm window light and shadow from blinds fall across the scene. Minimal, calm, inviting, premium. No people, no hands. Photorealistic, 50mm, f/5.6, soft shadows, subtle film grain, color graded in deep bottle green and muted brass with cool paper-white highlights. Vertical 4:5 composition with generous negative space.
```

- **Negative prompt:** wspólny + `handwriting, writing on pages, phone screen on, envelope with address, stamps`.

---

## 6. `og-image` — obrazek do udostępniania (1200 × 630)

- **Plik:** `assets/img/og-image.jpg` (JPG, < 300 KB)
- **Wymiary:** 1200 × 630 px (1,91:1)
- **Gdzie:** `index.html` → `<head>`, element `meta[data-hf-slot="og-image"]` z komentarzem `<!-- HF: og-image … -->`. Logo i tekst nakłada się dopiero w edycji (białe logo `assets/img/logo.png` na ciemnym lewym polu) — model ma go nie generować.
- **Podmiana** (dodaj w `<head>` każdej strony albo przynajmniej `index.html`; og:image wymaga adresu absolutnego, więc uzupełnij po ustaleniu domeny):

```html
<meta property="og:image" content="https://ksiegowoscit.pl/assets/img/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Księgowość IT — biuro rachunkowe dla branży IT">
<meta name="twitter:card" content="summary_large_image">
```

- **Prompt:**

```
Wide editorial photograph, 1.91:1, calm modern office desk at dusk on the right half: slim monitor with soft cool glow (unreadable), neat paper documents, brass pen, green plant, large window with twilight sky fading to warm brass. The left 45% of the frame is a smooth, dark, almost uniform deep bottle-green wall in soft shadow, empty, suitable for placing a logo and headline later. Photorealistic, 35mm, shallow depth of field, subtle film grain, color graded in deep bottle green and muted brass.
```

- **Negative prompt:** wspólny.
