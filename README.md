# Księgowość IT — podglądy

Siedem niezależnych, wielostronicowych propozycji nowej strony ksiegowoscit.pl (biuro rachunkowe dla specjalistów IT). Obecna strona i domena pozostają bez zmian.

| Wersja | Kierunek |
|---|---|
| `wersja-1/` | **Kobalt**: zaakceptowany projekt jednostronicowy rozłożony na podstrony |
| `wersja-2/` | **Dokumentacja**: strona w stylu dokumentacji technicznej z bocznym menu i spisem treści |
| `wersja-3/` | **Gabinet**: premium, szwajcarska siatka, szeryfowe nagłówki, najwięcej fotografii |
| `wersja-4/` | **Produkt**: przyjazny styl SaaS, bento grid i makiety interfejsu |
| `wersja-5/` | **Terminal**: dark-first, estetyka terminala i edytora kodu |
| `wersja-6/` | **Teczki** — księgowość przez pryzmat pierwszego kontraktu B2B, zagranicznych faktur i IP Box |
| `wersja-7/` | **Księga**: strona jak arkusz księgi rachunkowej. Czerwony margines z numerami zapisów, konto teowe „Ty / My”, sama typografia (Archivo, Red Hat Mono), bez zdjęć i grafik AI, jasny i ciemny motyw |

Każda wersja ma podstrony: `index`, `uslugi`, `ip-box`, `wspolpraca`, `o-firmie`, `kontakt`, `rodo`, `404`.

## Podgląd lokalny

```sh
cd ~/dev/ksiegowoscit-preview
python3 -m http.server 8766 --bind 127.0.0.1
```

Potem otwórz <http://127.0.0.1:8766/>.

## Zasady

- Statyczny HTML, CSS i odrobina JS. Bez kroku budowania, bez zewnętrznych żądań (fonty lokalne, licencja OFL), bez formularzy i bez bazy danych.
- Logo to oryginalny plik z obecnej strony (`assets/logo.png`, `wersja-N/assets/img/logo.png`), bez zmian. Jest białe, więc zawsze stoi na ciemnym tle.
- Treść pochodzi wyłącznie ze starej strony (`_brief/BRIEF.md`). Nie dodano cen, opinii, osób ani statystyk. Przed publikacją właściciel powinien potwierdzić dane: adres, godziny, IOD i link do Facebooka.
- `noindex` w każdej stronie i `robots.txt` z `Disallow: /`. To nie jest kontrola dostępu: podgląd na GitHub Pages jest publiczny.

## Grafiki AI (Higgsfield)

Miejsca na grafiki są oznaczone w HTML atrybutem `data-hf-slot` i komentarzem `<!-- HF: … -->`. Do czasu wygenerowania grafik każda strona ma zastępniki z CSS i SVG i wygląda kompletnie.

Specyfikacja i prompty dla każdego slotu są w `wersja-N/IMAGES.md`, a procedura w `NASTEPNA-SESJA.md`.

Stan (29.11.2026): wszystkie sloty mają już grafiki z Higgsfield (GPT Image 2.6, wideo Seedance 2.5 720p, pętle 5 s bez dźwięku). Hero w wersjach 1, 3, 4 i 5 to wideo z posterem WebP; przy `prefers-reduced-motion` zostaje sam obraz. `og:image` wskazuje na adres podglądu na GitHub Pages, więc przy przenosinach na ksiegowoscit.pl trzeba go zmienić. Oryginały, oba warianty każdego slotu i skrypt podmiany leżą lokalnie w `_higgsfield/` (poza repozytorium).

## Pliki pomocnicze

- `_brief/`: brief treści, logo źródłowe, referencja wersji 1. Nie jest potrzebny do działania stron i można go nie publikować.
- `miniatury/`: zrzuty 1440×900 do galerii.
