# Wersja 2 „Dokumentacja” — sloty na grafiki Higgsfield AI

Strona jest kompletna bez tych grafik: każdy slot ma zastępnik z inline SVG (kolory z CSS-owych zmiennych, działa w jasnym i ciemnym motywie).
Sloty są oznaczone atrybutem `data-hf-slot="…"` i komentarzem `<!-- HF: nazwa → assets/img/nazwa.webp -->`.

Paleta do promptów: chłodna, neutralna biel `#F5F7F9`, jasna szarość `#EEF2F5`, grafitowy granat `#0F1822`, akcent głęboki teal `#0B6E68` / jasny teal `#4FD1C0`. Bez fioletów, bez gradientów fiolet–niebieski.

Wspólne zasady: bez tekstu, liter, cyfr, logo i marek; bez ludzi z twarzami; dużo wolnej przestrzeni; eksport do WebP (jakość ~80), docelowo < 200 KB.

---

## 1. `hero-wprowadzenie`

- **Plik docelowy:** `assets/img/hero-wprowadzenie.webp` (+ opcjonalnie `hero-wprowadzenie-dark.webp`)
- **Wymiary:** 1600×600 px (8:3); wygeneruj 2400×900 i zmniejsz
- **Gdzie:** `index.html` → `figure.figure[data-hf-slot="hero-wprowadzenie"]` (pod przyciskami, nad sekcją „Dla kogo”)
- **Jak podmienić:** zastąp `<svg class="ill" …>…</svg>` wewnątrz figure elementem:

```html
<picture>
  <source srcset="assets/img/hero-wprowadzenie-dark.webp" media="(prefers-color-scheme: dark)">
  <img src="assets/img/hero-wprowadzenie.webp" width="1600" height="600"
       alt="Ilustracja: dokumenty księgowe układające się w uporządkowany rejestr" loading="eager">
</picture>
```
`<figcaption>` zostaw. CSS (`.figure img{width:100%;height:auto}`) już jest — nic więcej nie trzeba.

- **Prompt (EN):**
  > Clean isometric technical illustration on a very light cool-grey background (#F5F7F9) with a faint square grid. On the left a dark graphite-navy code editor window (#0F1822) with abstract teal (#4FD1C0) and grey line placeholders; a dotted teal arrow flows to the right into a neat stack of white paper documents and a small ledger card with teal check dots. Minimal, precise, developer-documentation aesthetic, soft subtle shadows, flat colours, lots of negative space, wide 8:3 composition, centered subject, high detail, crisp edges.
- **Negative prompt:** text, letters, numbers, words, logos, brand names, watermark, signature, people, faces, hands, purple, violet, blue-purple gradient, neon, glow, clutter, photorealistic office, stock photo, 3D render plastic look, dark background, heavy shadows, blur, noise

## 2. `ilustracja-ip-box`

- **Plik docelowy:** `assets/img/ilustracja-ip-box.webp`
- **Wymiary:** 1600×700 px (16:7)
- **Gdzie:** `ip-box.html` → `figure.figure[data-hf-slot="ilustracja-ip-box"]` (nad sekcją „Czym jest IP Box”)
- **Jak podmienić:** zastąp `<svg class="ill" …>…</svg>` wewnątrz figure:

```html
<img src="assets/img/ilustracja-ip-box.webp" width="1600" height="700"
     alt="Ilustracja: kod źródłowy przekształcany w udokumentowane prawo własności intelektualnej" loading="lazy">
```

- **Prompt (EN):**
  > Isometric technical illustration, light cool-grey background (#F5F7F9) with a subtle grid. A dark graphite-navy screen (#0F1822) showing abstract indented code lines in grey with teal highlights (#4FD1C0), connected by a dotted teal path to a white document folder with a teal seal / checkmark badge and a small shield, symbolising documented intellectual property and software copyright. Precise, calm, minimal, flat colours with soft shadows, generous negative space, wide 16:7 composition.
- **Negative prompt:** text, letters, numbers, code characters, logos, brand names, copyright symbol, watermark, people, faces, money, coins, banknotes, calculator, purple, violet, blue-purple gradient, neon glow, clutter, photorealism, dark background

## 3. `og-image`

- **Plik docelowy:** `assets/img/og-image.webp` (lepiej też `og-image.png` — nie wszystkie serwisy czytają WebP)
- **Wymiary:** 1200×630 px (1.91:1)
- **Gdzie:** `index.html` → `<head>`: `meta[data-hf-slot="og-image"]` (og:image:alt) i zakomentowane `og:image` tuż nad nim. Opcjonalnie skopiuj meta do pozostałych podstron.
- **Jak podmienić:** odkomentuj linię i ustaw absolutny URL po publikacji (serwisy społecznościowe wymagają adresu absolutnego):

```html
<meta property="og:image" content="https://ADRES-PODGLADU/wersja-2/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
```
Logo i nazwę marki nałóż ręcznie w edytorze (lewa strona, na ciemnym polu — logo jest białe); generator ma dać tylko tło/ilustrację.

- **Prompt (EN):**
  > Wide 1200x630 banner background: left 45% solid deep graphite-navy (#0F1822) empty area for later overlay; right side a minimal isometric illustration of a dark code window connected by a dotted teal (#4FD1C0) line to a neat stack of white accounting documents on a light cool-grey grid (#F5F7F9). Clean developer-documentation style, flat colours, soft shadows, crisp, lots of negative space.
- **Negative prompt:** text, letters, numbers, logos, brand names, watermark, people, faces, purple, violet, gradient purple-blue, neon, clutter, photorealism, busy background
