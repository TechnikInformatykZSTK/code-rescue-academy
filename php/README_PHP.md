# CODE RESCUE Academy · PHP i MySQL · INF.03

## Główna ścieżka egzaminacyjna

Otwórz `php/index.html`. Mapa po lewej ma cztery moduły i 15 lekcji.
Tak jak w ścieżce JavaScript: **Kurs i teoria → Laboratorium → Sprawdź wiedzę → Misje**.
W teorii zobaczysz najważniejsze pojęcia, krótki przykład i wskazówkę, jak odczytać polecenie z arkusza. Każda lekcja zawiera omówienie fragmentu kodu linia po linii i próbę „przewidź wynik”. Każdy quiz ma pięć pytań i wyjaśnienia po sprawdzeniu. GitBook ZSTK służy do pogłębiania tematu.

- **Słownik INF.03**: wyszukiwanie pojęć i odnośniki do właściwych lekcji.
- **Egzamin próbny**: pełny arkusz treningowy, 10 dodatkowych wzorców i naprawianie błędów.
- **Mapa kompetencji**: lokalne postępy, osobne szkice laboratorium i misji, eksport i import. Dotychczasowe adresy i szkice starszych ćwiczeń zachowano, bez drugiego spisu lekcji w menu.

W pierwszej lekcji znajdziesz porównanie apostrofów, cudzysłowów, kropki i krótkiego echo. Gotowy plik do uruchomienia w XAMPP: `cudzyslowy.php`.

## Uruchamianie kodu

Pobierz pliki i rozpakuj folder `gitbook-php` do `htdocs` XAMPP. Uruchom Apache. Od modułu 3 uruchom także MySQL i zaimportuj wskazany plik SQL w phpMyAdmin. Kurs koloruje i pobiera kod, ale go nie wykonuje; wynik programu sprawdza się przez `localhost`.
Skrypty z bazą mają własne połączenie MySQLi. Tylko wydzielona lekcja `require` pokazuje oba zapisy w osobnych plikach.

W laboratorium ścieżka zapisu i adres localhost zmieniają się razem z plikiem w edytorze. Pliki zależne, np. `odbior.php`, wskazują adres strony startowej. „Porównaj z kodem startowym” nie zastępuje szkicu. Strona główna pozwala wrócić do ostatniej lekcji.

## Publikacja

Moduł działa w istniejącej ścieżce `php/`. Przed publikacją przetestuj ekran startowy, wszystkie cztery zakładki, słownik, egzamin, import i eksport. Nie nadpisuj kodu ścieżki JavaScript w głównym `index.html`.

### Wyświetlanie danych według efektu

Menu „Wyświetlanie danych” prowadzi od polecenia do podglądu wyniku i kompletnego kodu: lista, tabela, cztery zapisy tekstu, dwa bloki z jednego SELECT, wybór produktu, filtrowanie i zdjęcie z odnośnikiem do szczegółów. Przykłady są dostępne także z lekcji. Katalog `gitbook-php/09-warianty` dodano do istniejącego ZIP-a, bez zmieniania pozostałych skryptów i baz. Do przykładu z aktorami wykorzystano istniejący katalog `11-kino`. Podgląd na GitHub Pages jest ilustracją wyniku, a pobrany kod wykonuje się w XAMPP.
