# Wersja 4 „Produkt” — sloty na grafiki z Higgsfield AI

Strona jest kompletna bez tych obrazów (zastępniki CSS / inline SVG). Każdy slot jest oznaczony w HTML
atrybutem `data-hf-slot="nazwa"` oraz komentarzem `<!-- HF: nazwa → assets/img/nazwa.webp -->`.
Wyszukiwanie: `grep -n "data-hf-slot\|HF:" *.html`.

**Wspólny styl (doklej do każdego promptu):** clean 3D render, soft clay material, matte surfaces, rounded friendly shapes,
studio lighting with soft shadows, white / very light mint background (#F2F6F5), color palette: deep navy (#0B1B33),
fresh emerald-teal (#14B88A), small coral accents (#FF6F5B), modern SaaS product illustration, minimal, high detail.

**Wspólny negative prompt:** text, letters, numbers, words, typography, logo, brand, emblem, badge, watermark, signature,
license plate, people, faces, hands, money, banknotes, coins, purple, violet-to-blue gradient, neon, cluttered background,
dark moody lighting, photorealistic skin, low quality, blurry, jpeg artifacts, distorted geometry.

Eksport: WebP (jakość ~80), dodatkowo wersja 2× jeśli potrzebna. Pliki do `assets/img/`.

---

## 1. `hero-3d` — ilustracja 3D w hero (Start)

- **Plik:** `assets/img/hero-3d.webp`
- **Wymiary:** 1200×1200 (1:1), wyświetlane ok. 440×440 px; tło przezroczyste lub jednolite #F2F6F5 → najlepiej PNG/WebP z alfą.
- **Gdzie:** `index.html` → `.hero .stage > .stage-orb[data-hf-slot="hero-3d"]` (obecnie `<div class="orb-ph">` — kula z gradientem za makietami).
- **Podmiana:** zastąp wnętrze `.stage-orb`:
  ```html
  <!-- HF: hero-3d → assets/img/hero-3d.webp -->
  <div class="stage-orb enter" data-hf-slot="hero-3d" aria-hidden="true">
    <img src="assets/img/hero-3d.webp" width="1200" height="1200" alt="" loading="eager" decoding="async"
         style="width:100%;height:100%;object-fit:contain">
  </div>
  ```
  (obraz dekoracyjny za makietami → `alt=""` i `aria-hidden`; jeśli ma być znaczący: `alt="Trójwymiarowa ilustracja: kalendarz i dokumenty księgowe"`.)
  Klasę `.orb-ph` można wtedy usunąć z CSS.
- **Prompt (EN):** `A floating 3D composition of a rounded desk calendar page with two highlighted day tiles (one emerald, one coral, no numbers), a small stack of blank paper documents with a check-mark badge, and a soft rounded envelope, arranged on a large soft emerald-teal sphere, clean 3D render, soft clay material, matte, studio lighting, soft shadow, light mint background, deep navy and emerald palette with tiny coral accents, minimal SaaS illustration, centered, isometric three-quarter view`
- **Negative:** wspólny negative prompt.
- **Wariant wideo (5 s, pętla):** `assets/img/hero-3d.mp4` + `hero-3d.webm`, 1080×1080, bez dźwięku.
  - **Prompt ruchu (EN):** `Gentle seamless loop: the calendar page and documents float slowly up and down by a few pixels with slight rotation, the envelope bobs softly, the highlighted emerald day tile pulses subtly once, soft light sweeps across the sphere; camera static; calm, smooth, 5 seconds, perfect loop, first and last frame identical`
  - **HTML:**
    ```html
    <video class="hero-video" width="1080" height="1080" autoplay muted loop playsinline preload="none"
           poster="assets/img/hero-3d.webp" aria-hidden="true" style="width:100%;height:100%;object-fit:contain">
      <source src="assets/img/hero-3d.webm" type="video/webm">
      <source src="assets/img/hero-3d.mp4" type="video/mp4">
    </video>
    ```
    oraz w CSS: `@media (prefers-reduced-motion:reduce){.hero-video{display:none}}` (wtedy pokaż sam `<img>` z posterem).

## 2. `samochod` — kafel „Zniżki na samochody” (Start)

- **Plik:** `assets/img/samochod.webp`
- **Wymiary:** 1200×900 (4:3), wyświetlane ok. 360×270 px.
- **Gdzie:** `index.html` → `.bento .tile-media[data-hf-slot="samochod"]` (obecnie `.ph.ph-car` z inline SVG auta).
- **Podmiana:**
  ```html
  <!-- HF: samochod → assets/img/samochod.webp -->
  <div class="tile-media" data-hf-slot="samochod">
    <img src="assets/img/samochod.webp" width="1200" height="900" loading="lazy" decoding="async"
         alt="Nowoczesny samochód w jasnym studiu">
  </div>
  ```
- **Prompt (EN):** `Studio product shot of a modern premium compact sedan, generic design with no brand features, deep navy paint, three-quarter front view, standing on a seamless light mint studio floor with a soft reflection, soft diffused studio lighting, subtle emerald rim light, a small coral accent light in the background, clean minimal composition, lots of negative space, 3D render, high detail`
- **Negative:** wspólny + `car brand logo, grille emblem, badge, BMW, Mercedes, Skoda, license plate, showroom signage, people`.

## 3. `dotacje` — kafel „Dotacje unijne” (Start)

- **Plik:** `assets/img/dotacje.webp`
- **Wymiary:** 1200×900 (4:3), wyświetlane ok. 360×270 px.
- **Gdzie:** `index.html` → `.bento .tile-media[data-hf-slot="dotacje"]` (obecnie `.ph.ph-grant` z inline SVG słupków i strzałki).
- **Podmiana:**
  ```html
  <!-- HF: dotacje → assets/img/dotacje.webp -->
  <div class="tile-media" data-hf-slot="dotacje">
    <img src="assets/img/dotacje.webp" width="1200" height="900" loading="lazy" decoding="async"
         alt="Ilustracja 3D: rosnące słupki i rakieta — rozwój firmy">
  </div>
  ```
- **Prompt (EN):** `Clean 3D illustration of business growth: three rounded bar blocks rising left to right (navy, emerald, coral), a small friendly rocket lifting off from the tallest bar with a soft cloud trail, a curved upward arrow, soft clay material, matte, studio lighting, soft shadows, warm very light peach background, minimal SaaS style, centered composition`
- **Negative:** wspólny + `flag, EU stars, euro sign, currency symbols, chart labels`.

## 4. `ipbox-3d` — ilustracja w nagłówku strony IP Box

- **Plik:** `assets/img/ipbox-3d.webp`
- **Wymiary:** 1200×1200 (1:1), wyświetlane do 420×420 px.
- **Gdzie:** `ip-box.html` → `.page-hero .tile-media[data-hf-slot="ipbox-3d"]` (obecnie `.ph.ph-ipbox` z inline SVG tarczy z `</>`).
- **Podmiana:**
  ```html
  <!-- HF: ipbox-3d → assets/img/ipbox-3d.webp -->
  <div class="tile-media" data-hf-slot="ipbox-3d" style="aspect-ratio:1;max-width:420px;width:100%;margin:0 auto;border-radius:var(--r-xl)">
    <img src="assets/img/ipbox-3d.webp" width="1200" height="1200" loading="eager" decoding="async"
         alt="Ilustracja 3D: tarcza chroniąca kod — własność intelektualna">
  </div>
  ```
- **Prompt (EN):** `A rounded 3D shield in deep navy with glowing emerald code bracket symbols (angle brackets and a slash) embossed on the front, a small coral sphere floating near the top right corner, floating above a soft shadow, clean 3D render, soft clay material, matte, studio lighting, light mint background, minimal, centered, premium SaaS illustration`
- **Negative:** wspólny negative prompt (uwaga: nawiasy `</>` są dozwolone jako kształt, ale bez liter i cyfr).

## 5. `og-image` — obraz udostępniania (wszystkie strony)

- **Plik:** `assets/img/og-image.jpg` (JPEG, bo część serwisów nie czyta WebP)
- **Wymiary:** 1200×630 (1.91:1). Zostaw wolny lewy obszar ~55% szerokości na późniejsze nałożenie logo i hasła (nakładamy w edytorze, nie w AI).
- **Gdzie:** `<head>` każdej strony — zakomentowany blok `<!-- HF: og-image → assets/img/og-image.jpg ... -->` (brak elementu z `data-hf-slot`, bo to meta tag).
- **Podmiana:** odkomentuj w każdym pliku:
  ```html
  <meta property="og:image" content="assets/img/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Księgowość IT — biuro rachunkowe dla branży IT">
  ```
  Uwaga: serwisy społecznościowe wymagają adresu bezwzględnego — po ustaleniu domeny docelowej zamień ścieżkę na pełny URL.
- **Prompt (EN):** `Wide banner composition, right side: floating 3D UI cards — a rounded calendar card with one emerald and one coral highlighted tile, a document list card with small status pills, a chat bubble card — on a soft emerald sphere; left side: empty clean light mint space for text; clean 3D render, soft clay material, studio lighting, soft shadows, deep navy, emerald-teal and coral palette, modern SaaS hero banner, 1200x630`
- **Negative:** wspólny negative prompt.
