# Następna sesja: grafiki z Higgsfield

## 1. Przed uruchomieniem Claude Code (raz)

Dodaj hostowany serwer MCP Higgsfield. Logowanie odbywa się przez przeglądarkę (OAuth), klucz API nie jest potrzebny:

```sh
claude mcp add --transport http --scope user higgsfield https://mcp.higgsfield.ai/mcp
```

Alternatywa oficjalna: Higgsfield CLI, instrukcja na https://higgsfield.ai/cli (zakładka Claude Code).

## 2. Po otwarciu nowej sesji

1. Uruchom Claude Code w katalogu projektu:
   ```sh
   cd ~/dev/ksiegowoscit-preview && claude
   ```
2. Wpisz `/mcp`, wybierz **higgsfield** i zaloguj się w przeglądarce. Po zalogowaniu serwer powinien mieć status `connected`.
3. Wklej poniższe polecenie:

> Pracujemy w ~/dev/ksiegowoscit-preview: 5 wersji strony biura rachunkowego Księgowość IT (przeczytaj README.md i _brief/BRIEF.md). Każda wersja ma plik wersja-N/IMAGES.md ze slotami na grafiki, czyli elementami z atrybutem data-hf-slot, i gotowymi promptami.
> 1. Sprawdź, jakie modele obrazu i wideo udostępnia MCP Higgsfield i ile kosztują kredyty. Pokaż mi plan: lista slotów, model, liczba wariantów i szacowany koszt. Poczekaj na moją akceptację.
> 2. Po akceptacji wygeneruj grafiki wersja po wersji. Dla każdego slotu zrób 2 warianty, wybierz lepszy (spójny z paletą, bez tekstu, bez logo i marek, bez zniekształconych dłoni czy twarzy), zapisz oryginał w _higgsfield/wersja-N/ i zoptymalizowaną kopię webp (wideo: mp4 H.264 bez dźwięku, maks. ok. 2 MB, plus poster webp) w wersja-N/assets/img/.
> 3. Podmień zastępniki w HTML zgodnie z instrukcją w IMAGES.md: width/height, loading="lazy" poza hero, alt po polsku, wideo z autoplay muted loop playsinline i wyłączeniem przy prefers-reduced-motion. Zachowaj kontrast tekstu na obrazach.
> 4. Sprawdź każdą wersję w Playwright (1440 px i 390 px, jasny i ciemny motyw), odśwież miniatury w miniatury/ i daj mi listę zmian.
> Logo zostaje oryginalne, nie generuj go. Nie publikuj niczego bez mojej zgody.

## 3. Publikacja podglądu

Podgląd jest już opublikowany na GitHub Pages: https://kzaorski.github.io/ksiegowoscit-preview/
Repozytorium: https://github.com/kzaorski/ksiegowoscit-preview (publiczne, gałąź `main`, katalog `/`).

Po wygenerowaniu grafik i Twojej akceptacji wystarczy powiedzieć „wypchnij na gh-pages”, czyli:

```sh
cd ~/dev/ksiegowoscit-preview && git add -A && git commit -m "Add Higgsfield images" && git push
```

GitHub Pages przebuduje stronę w ok. minutę. Katalogi `_brief/` i `_higgsfield/` są w `.gitignore` i zostają tylko lokalnie. Pamiętaj, że `og:image` wymaga pełnego adresu, np. `https://kzaorski.github.io/ksiegowoscit-preview/wersja-3/assets/img/og-image.jpg`.
