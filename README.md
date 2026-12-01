# CODE RESCUE Academy

Interaktywny kurs JavaScript oraz PHP i MySQL przygotowujący do kwalifikacji **INF.03**.

- **JavaScript:** 34 lekcje, laboratoria, misje, tryb „Napraw kod”, mapa kompetencji i autorski próbny egzamin praktyczny.
- **PHP i MySQL:** 16 lekcji, quizy, misje na trzech poziomach, cztery zadania treningowe z rozwiązaniami i arkusz „Szkolna wypożyczalnia”.

## Uruchomienie

[Otwórz kurs online](https://TechnikInformatykZSTK.github.io/code-rescue-academy/) i wybierz **JavaScript** albo **PHP** w nagłówku. Aby skorzystać z lokalnej kopii, rozpakuj całą paczkę i otwórz `index.html` w przeglądarce. Skrypty PHP z ćwiczeń uruchom w XAMPP.

## Publikacja na GitHub Pages

1. Utwórz publiczne repozytorium `code-rescue-academy` na koncie GitHub.
2. Prześlij pliki `index.html`, `tracks.css`, pliki Markdown i cały katalog `php/` do katalogu głównego gałęzi `main`.
3. W repozytorium otwórz **Settings → Pages**.
4. W sekcji **Build and deployment** wybierz **Deploy from a branch**, następnie **main** i **/(root)**, po czym zapisz.
5. Poczekaj na publikację i sprawdź adres `https://TechnikInformatykZSTK.github.io/code-rescue-academy/` (jeżeli właścicielem repozytorium jest `TechnikInformatykZSTK`).

Adres będzie publiczny: nie jest to dostęp ograniczony do uczniów. Do publikacji nie trzeba wgrywać plików z danymi uczniów.

## Dane i postępy

Postępy są zapisywane lokalnie w pamięci przeglądarki (`localStorage`) pod dotychczasowymi kluczami. GitHub Pages nie odbiera wyników uczniów i nie udostępnia panelu nauczyciela. Dane z wersji otwieranej jako lokalny plik **nie przeniosą się automatycznie** na adres GitHub Pages. Zachowaj kopię dotychczasowego pliku; jeśli aplikacja pozwala, wyeksportuj dostępne dane.

## Ograniczenia

To aplikacja edukacyjna do samodzielnej nauki, **nie system do formalnego oceniania**. Automatyczne testy nie weryfikują wszystkich możliwych przypadków. Kod ucznia uruchamia się w osadzonych ramkach `iframe` z atrybutem `sandbox="allow-scripts"` bez `allow-same-origin`, ale nie należy traktować tego jako pełnego audytu bezpieczeństwa.

Część lekcji omawia biblioteki i frameworki, a ich kompletne uruchamianie może wymagać osobnych środowisk. Quizy PHP są sprawdzane na stronie. Skrypty z laboratoriów i misji uruchamia się lokalnie w XAMPP. Pliki do pobrania są w zakładce **Materiały**.

## Aktualizowanie

Aby opublikować kolejną wersję, zaktualizuj pliki kursu i wykonaj commit. Adres strony pozostanie taki sam. Przed zmianą wersji przetestuj kurs w przeglądarce i wykonaj kopię danych.

## Przenoszenie postępów między urządzeniami

W zakładce **Mapa kompetencji** można wyeksportować postępy do JSON i zaimportować je na drugim urządzeniu. Import zastępuje obecny zapis lokalny i wymaga potwierdzenia; wcześniej zaleca się eksport kopii zapasowej. Kurs PHP ma oddzielny import i eksport w zakładce **Moje postępy**. Dane zapisane pod innym adresem witryny można przenieść przez odpowiedni import.

## Formatowanie kodu

Edytory misji, naprawiania kodu, laboratorium i egzaminu mają przyciski formatowania wcięć. W edytorach działa także Tab i automatyczne wcięcie po Enter.
