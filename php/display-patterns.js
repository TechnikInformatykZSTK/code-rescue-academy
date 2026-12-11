/* Pliki PHP takie same jak w Cwiczenia_PHP_GitBook_INF03.zip. */
globalThis.PhpDisplayPatterns = [
  {
    "id": "list",
    "title": "Lista wypunktowana",
    "prompt": "Wypisz nazwy wszystkich produktów w liście.",
    "lesson": "lista",
    "sql": "sklep.sql",
    "files": [
      {
        "path": "09-warianty/01-lista.php",
        "code": "<?php\n// Uruchom MySQL w XAMPP i zaimportuj sklep.sql.\n$db = mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = 'SELECT nazwa, cena FROM produkty ORDER BY id_produktu';\n$wynik = mysqli_query($db, $sql);\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Lista produktów</title>\n</head>\n<body>\n    <h1>Lista produktów</h1>\n    <ul>\n        <?php\n        while ($produkt = mysqli_fetch_assoc($wynik)) {\n            $nazwa = htmlspecialchars($produkt['nazwa'], ENT_QUOTES, 'UTF-8');\n            echo '<li>' . $nazwa . '</li>';\n        }\n        ?>\n    </ul>\n    <?php mysqli_close($db); ?>\n</body>\n</html>\n"
      }
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-9-wyswietlanie-danych-w-liscie-php",
    "trace": [
      [
        "$wynik",
        "To wynik SELECT, jeszcze nie lista na stronie."
      ],
      [
        "while + mysqli_fetch_assoc()",
        "Przy każdym obrocie masz jeden produkt. Z niego bierzesz kolumnę nazwa."
      ],
      [
        "<ul> i <li>",
        "Lista jest jedna, więc <ul> jest poza pętlą. Każdy produkt dostaje osobne <li> w pętli."
      ]
    ],
    "task": "Zamień oba znaczniki ul na ol. Niczego nie zmieniaj w SQL ani w pętli.",
    "result": "Te same trzy nazwy mają teraz numery 1, 2 i 3.",
    "preview": {
      "list": [
        "Klawiatura",
        "Mysz",
        "Podkładka"
      ]
    },
    "note": ""
  },
  {
    "id": "table",
    "title": "Tabela z bazy",
    "prompt": "Pokaż nazwę i cenę każdego produktu w tabeli.",
    "lesson": "tabela",
    "sql": "sklep.sql",
    "files": [
      {
        "path": "09-warianty/02-tabela.php",
        "code": "<?php\n// Uruchom MySQL w XAMPP i zaimportuj sklep.sql.\n$db = mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = 'SELECT nazwa, cena FROM produkty ORDER BY id_produktu';\n$wynik = mysqli_query($db, $sql);\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Cennik</title>\n</head>\n<body>\n    <h1>Cennik</h1>\n    <table>\n        <thead>\n            <tr><th>Produkt</th><th>Cena</th></tr>\n        </thead>\n        <tbody>\n            <?php while ($produkt = mysqli_fetch_assoc($wynik)) { ?>\n                <tr>\n                    <td><?= htmlspecialchars($produkt['nazwa'], ENT_QUOTES, 'UTF-8') ?></td>\n                    <td><?= $produkt['cena'] ?> zł</td>\n                </tr>\n            <?php } ?>\n        </tbody>\n    </table>\n    <?php mysqli_close($db); ?>\n</body>\n</html>\n"
      }
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-10-tabela-w-php",
    "trace": [
      [
        "SELECT nazwa, cena",
        "MySQL oddaje dwie kolumny. PHP odczytuje je po tych właśnie nazwach."
      ],
      [
        "<th> poza pętlą",
        "„Produkt” i „Cena” to nagłówki. Wypisujesz je tylko raz."
      ],
      [
        "<tr> w pętli",
        "Jedno przejście daje jeden wiersz <tr>, a dwie wartości trafiają do dwóch komórek <td>."
      ]
    ],
    "task": "Zmień sortowanie SQL na ORDER BY cena ASC. Zostaw HTML tak, jak jest.",
    "result": "Podkładka pojawia się w pierwszym wierszu danych.",
    "preview": {
      "rows": [
        [
          "Klawiatura",
          "99.99 zł"
        ],
        [
          "Mysz",
          "49.99 zł"
        ],
        [
          "Podkładka",
          "12.50 zł"
        ]
      ]
    },
    "note": ""
  },
  {
    "id": "echo",
    "title": "Tekst z tablicy: cztery zapisy",
    "prompt": "Wyświetl tę samą nazwę i cenę kilkoma sposobami.",
    "lesson": "echo",
    "sql": null,
    "files": [
      {
        "path": "09-warianty/07-echo.php",
        "code": "<?php\n// Te dwie tablice opisują ten sam produkt.\n$produkt = ['nazwa' => 'Mysz', 'cena' => 49.99];\n$produktNum = ['Mysz', 49.99];\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Jeden produkt, cztery zapisy</title>\n</head>\n<body>\n    <h1>Jeden produkt, cztery zapisy</h1>\n    <p>Klucz i kropka: <?php echo $produkt['nazwa'] . ' – ' . $produkt['cena']; ?> zł</p>\n    <p>Indeks i kropka: <?php echo $produktNum[0] . ' – ' . $produktNum[1]; ?> zł</p>\n    <p>Klamerki: <?php echo \"{$produkt['nazwa']} – {$produkt['cena']}\"; ?> zł</p>\n    <p>Krótki zapis: <?= $produkt['nazwa'] ?> – <?= $produkt['cena'] ?> zł</p>\n</body>\n</html>\n"
      }
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-wyswietlanie-z-tablic-w-echo",
    "trace": [
      [
        "$produkt['nazwa'] i $produktNum[0]",
        "Klucz jest nazwą pola, a indeks 0 oznacza pierwszą wartość. W tej próbie tablice zapisano ręcznie: odpowiadają kształtom z fetch_assoc i fetch_row."
      ],
      [
        "Kropka i klamerki",
        "Kropka skleja tekst z wartościami. W cudzysłowie podwójnym klamerki wyznaczają początek i koniec odwołania do tablicy."
      ],
      [
        "<?= … ?>",
        "To skrót <?php echo …; ?>. Używaj w HTML, gdy wstawiasz jedną wartość albo wynik prostego wyrażenia."
      ]
    ],
    "task": "Zmień nazwę w obu tablicach na Podkładka. Nie zmieniaj instrukcji echo.",
    "result": "Wszystkie cztery linie pokazują nazwę Podkładka z tą samą ceną.",
    "preview": {
      "lines": [
        "Klucz i kropka: Mysz – 49.99 zł",
        "Indeks i kropka: Mysz – 49.99 zł",
        "Klamerki: Mysz – 49.99 zł",
        "Krótki zapis: Mysz – 49.99 zł"
      ]
    },
    "note": ""
  },
  {
    "id": "both",
    "title": "Lista i tabela z jednego SELECT",
    "prompt": "Pokaż te same rekordy w dwóch blokach.",
    "lesson": "wyswietlanie",
    "sql": "sklep.sql",
    "files": [
      {
        "path": "09-warianty/03-lista-i-tabela.php",
        "code": "<?php\n// Uruchom MySQL w XAMPP i zaimportuj sklep.sql.\n$db = mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = 'SELECT nazwa, cena FROM produkty ORDER BY id_produktu';\n$wynik = mysqli_query($db, $sql);\n// Zapisujemy wszystkie wiersze jako tablice z nazwami kolumn.\n$produkty = mysqli_fetch_all($wynik, MYSQLI_ASSOC);\nmysqli_close($db);\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Lista i cennik</title>\n</head>\n<body>\n    <h1>Lista i cennik</h1>\n    <h2>Produkty</h2>\n    <ul>\n        <?php foreach ($produkty as $produkt) { ?>\n            <li><?= htmlspecialchars($produkt['nazwa'], ENT_QUOTES, 'UTF-8') ?></li>\n        <?php } ?>\n    </ul>\n    <h2>Cennik</h2>\n    <table>\n        <thead>\n            <tr><th>Produkt</th><th>Cena</th></tr>\n        </thead>\n        <tbody>\n            <?php foreach ($produkty as $produkt) { ?>\n                <tr>\n                    <td><?= htmlspecialchars($produkt['nazwa'], ENT_QUOTES, 'UTF-8') ?></td>\n                    <td><?= $produkt['cena'] ?> zł</td>\n                </tr>\n            <?php } ?>\n        </tbody>\n    </table>\n</body>\n</html>\n"
      }
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-9-wyswietlanie-danych-w-liscie-php/zaawansowane-php-lista-+-tabela-na-jednej-stronie-foreach",
    "trace": [
      [
        "mysqli_fetch_all(..., MYSQLI_ASSOC)",
        "Zapisuje wszystkie wiersze w zwykłej tablicy PHP. Klucze wewnątrz wiersza to nazwy kolumn."
      ],
      [
        "Pierwsze foreach",
        "Każdy produkt daje jeden punkt listy."
      ],
      [
        "Drugie foreach",
        "Czyta tę samą tablicę od początku. Bez tablicy drugie while na już odczytanym wyniku byłoby puste."
      ]
    ],
    "task": "Dopisz WHERE cena < 50 przed ORDER BY. Zmień tylko zapytanie.",
    "result": "Mysz i Podkładka zostają w obu blokach; Klawiatura znika z obu.",
    "preview": {
      "list": [
        "Klawiatura",
        "Mysz",
        "Podkładka"
      ],
      "rows": [
        [
          "Klawiatura",
          "99.99 zł"
        ],
        [
          "Mysz",
          "49.99 zł"
        ],
        [
          "Podkładka",
          "12.50 zł"
        ]
      ]
    },
    "note": ""
  },
  {
    "id": "choose",
    "title": "Lista rozwijana → szczegóły",
    "prompt": "Użytkownik wybiera po nazwie, a PHP szuka po numerze.",
    "lesson": "formularze",
    "sql": "sklep.sql",
    "files": [
      {
        "path": "09-warianty/04-wybor.php",
        "code": "<?php\n// Uruchom MySQL w XAMPP i zaimportuj sklep.sql.\n$db = mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = 'SELECT id_produktu, nazwa FROM produkty ORDER BY id_produktu';\n$wynik = mysqli_query($db, $sql);\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Wybierz produkt</title>\n</head>\n<body>\n    <h1>Wybierz produkt</h1>\n    <form action=\"05-szczegoly.php\" method=\"get\">\n        <label for=\"produkt\">Produkt</label>\n        <select id=\"produkt\" name=\"id\" required>\n            <option value=\"\">Wybierz z listy</option>\n            <?php while ($produkt = mysqli_fetch_assoc($wynik)) { ?>\n                <option value=\"<?= (int) $produkt['id_produktu'] ?>\">\n                    <?= htmlspecialchars($produkt['nazwa'], ENT_QUOTES, 'UTF-8') ?>\n                </option>\n            <?php } ?>\n        </select>\n        <button type=\"submit\">Pokaż szczegóły</button>\n    </form>\n    <?php mysqli_close($db); ?>\n</body>\n</html>\n"
      },
      {
        "path": "09-warianty/05-szczegoly.php",
        "code": "<?php\n// name=\"id\" z formularza tworzy parametr id w adresie.\n$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);\nif ($id === null || $id === false || $id < 1) {\n    http_response_code(400);\n    exit('Wybierz produkt z listy.');\n}\n\n// Uruchom MySQL w XAMPP i zaimportuj sklep.sql.\n$db = mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03');\nmysqli_set_charset($db, 'utf8mb4');\n// $id przeszło kontrolę: to dodatnia liczba całkowita.\n$sql = 'SELECT nazwa, cena FROM produkty WHERE id_produktu = ' . $id;\n$wynik = mysqli_query($db, $sql);\n$produkt = mysqli_fetch_assoc($wynik);\nmysqli_close($db);\nif (!$produkt) {\n    http_response_code(404);\n    exit('Nie znaleziono produktu o tym numerze.');\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Szczegóły produktu</title>\n</head>\n<body>\n    <h1>Szczegóły produktu</h1>\n    <p>Nazwa: <?= htmlspecialchars($produkt['nazwa'], ENT_QUOTES, 'UTF-8') ?></p>\n    <p>Cena: <?= $produkt['cena'] ?> zł</p>\n    <a href=\"04-wybor.php\">Wróć do wyboru</a>\n</body>\n</html>\n"
      }
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/formularz-z-lista-rozwijana-i-wyswietleniem-szczegolow",
    "trace": [
      [
        "<select name=\"id\">",
        "Pobiera dane do wyboru. W każdym <option> tekst to nazwa produktu, ale value to jego numer."
      ],
      [
        "action + GET",
        "Formularz przekazuje wybrany numer do drugiego pliku, np. 05-szczegoly.php?id=2."
      ],
      [
        "WHERE id_produktu = …",
        "Drugi plik sprawdza numer i pobiera jeden rekord. Jedno mysqli_fetch_assoc() wystarczy."
      ]
    ],
    "task": "Wybierz Mysz i kliknij Pokaż szczegóły. Porównaj adres z wynikiem na stronie.",
    "result": "W adresie jest id=2. Strona pokazuje Mysz i cenę 49.99 zł.",
    "preview": {
      "choices": [
        "Klawiatura",
        "Mysz",
        "Podkładka"
      ],
      "lines": [
        "Po wybraniu Myszy: nazwa Mysz, cena 49.99 zł"
      ]
    },
    "note": "To wariant odczytu. W formularzu GitBooka spotkasz także POST z checkboxem do zapisu. Tu GET pozwala zobaczyć numer w adresie."
  },
  {
    "id": "filter",
    "title": "Filtr z formularza → tabela",
    "prompt": "Po wpisaniu ceny pokaż tylko pasujące produkty.",
    "lesson": "formularze",
    "sql": "sklep.sql",
    "files": [
      {
        "path": "09-warianty/06-filtr.php",
        "code": "<?php\n// Gdy pola jeszcze nie wysłano, wynikiem jest null; zły wpis daje false.\n$limit = filter_input(INPUT_GET, 'maks', FILTER_VALIDATE_INT);\n\n// Uruchom MySQL w XAMPP i zaimportuj sklep.sql.\n$db = mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03');\nmysqli_set_charset($db, 'utf8mb4');\n$wynik = null;\nif ($limit === null) {\n    $wynik = mysqli_query($db, 'SELECT nazwa, cena FROM produkty ORDER BY id_produktu');\n} elseif ($limit !== false && $limit >= 0) {\n    // Limit jest liczbą, więc PHP dopisuje do SQL tylko dozwoloną wartość.\n    $sql = 'SELECT nazwa, cena FROM produkty WHERE cena <= ' . $limit . ' ORDER BY id_produktu';\n    $wynik = mysqli_query($db, $sql);\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Produkty do wybranej ceny</title>\n</head>\n<body>\n    <h1>Produkty do wybranej ceny</h1>\n    <form method=\"get\">\n        <label for=\"maks\">Cena maksymalna w zł (pełne złote)</label>\n        <input id=\"maks\" name=\"maks\" type=\"number\" min=\"0\" required>\n        <button type=\"submit\">Filtruj</button>\n    </form>\n\n    <?php if ($wynik === null) { ?>\n        <p>Wpisz nieujemną liczbę całkowitą.</p>\n    <?php } elseif (mysqli_num_rows($wynik) === 0) { ?>\n        <p>Brak produktów w tej cenie.</p>\n    <?php } else { ?>\n        <table>\n            <thead>\n                <tr><th>Produkt</th><th>Cena</th></tr>\n            </thead>\n            <tbody>\n                <?php while ($produkt = mysqli_fetch_assoc($wynik)) { ?>\n                    <tr>\n                        <td><?= htmlspecialchars($produkt['nazwa'], ENT_QUOTES, 'UTF-8') ?></td>\n                        <td><?= $produkt['cena'] ?> zł</td>\n                    </tr>\n                <?php } ?>\n            </tbody>\n        </table>\n    <?php } ?>\n    <?php mysqli_close($db); ?>\n</body>\n</html>\n"
      }
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/filtrowanie-danych-z-bazy-formularz-z-kryteriami",
    "trace": [
      [
        "name=\"maks\"",
        "Odczytujemy pole z adresu jako liczbę. Brak pola, niepoprawne pole i liczba 0 to trzy różne sytuacje."
      ],
      [
        "WHERE cena <= …",
        "Ogranicza wiersze w MySQL, zanim PHP zacznie je wypisywać. Tu filtrujemy liczbę; w GitBooku znajdziesz też wyszukiwanie tekstu przez LIKE."
      ],
      [
        "mysqli_num_rows()",
        "Liczba 0 z zapytania to poprawny pusty wynik, dlatego zamiast pustej tabeli pokazujemy komunikat."
      ]
    ],
    "task": "Wpisz kolejno 50 i 1. Porównaj wyniki.",
    "result": "Dla 50 zobaczysz Mysz i Podkładkę. Dla 1 przeczytasz: Brak produktów w tej cenie.",
    "preview": {
      "caption": "Wynik dla maks = 50",
      "rows": [
        [
          "Mysz",
          "49.99 zł"
        ],
        [
          "Podkładka",
          "12.50 zł"
        ]
      ]
    },
    "note": ""
  },
  {
    "id": "actor",
    "title": "Zdjęcie z katalogu → karta aktora",
    "prompt": "Pokaż odnośnik z miniaturą i otwórz szczegóły po kliknięciu.",
    "lesson": "aktorzy",
    "sql": "11-kino/kino.sql",
    "files": [
      {
        "path": "11-kino/index.php",
        "code": "<?php\nmysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);\ntry {\n    $conn = mysqli_connect('localhost', 'root', '', 'kino_gitbook_inf03');\n    mysqli_set_charset($conn, 'utf8mb4');\n    $sql = 'SELECT id_aktora, imie, nazwisko, plik_awatara\n            FROM aktorzy ORDER BY id_aktora';\n    $wynik = mysqli_query($conn, $sql);\n\n} catch (mysqli_sql_exception $blad) {\n    error_log($blad->getMessage());\n    exit('Sprawdź połączenie, import kino.sql i zapytanie.');\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Aktorzy</title>\n</head>\n<body>\n    <h1>Aktorzy</h1>\n    <ul>\n        <?php while ($aktor = mysqli_fetch_assoc($wynik)) {\n            $id = (int) $aktor['id_aktora'];\n            $podpis = $aktor['imie'] . ' ' . $aktor['nazwisko'];\n\n            // Baza daje nazwę; przeglądarka pobierze plik z folderu obrazy.\n            $plik = basename($aktor['plik_awatara']);\n            if ($plik === '' || !is_file(__DIR__ . '/obrazy/' . $plik)) {\n                $plik = 'brak.svg';\n            }\n            $adresZdjecia = 'obrazy/' . rawurlencode($plik);\n        ?>\n            <li>\n                <a href=\"aktor.php?id=<?= $id ?>\">\n                    <img width=\"48\" height=\"48\" src=\"<?= $adresZdjecia ?>\" alt=\"\">\n                    <?= htmlspecialchars($podpis, ENT_QUOTES, 'UTF-8') ?>\n                </a>\n            </li>\n        <?php } ?>\n    </ul>\n</body>\n</html>\n<?php mysqli_close($conn); ?>\n"
      },
      {
        "path": "11-kino/aktor.php",
        "code": "<?php\n// id musi mieć tę samą nazwę co w href z index.php.\n$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);\nif ($id === null || $id === false || $id < 1) {\n    http_response_code(400);\n    exit('Niepoprawny identyfikator aktora.');\n}\n\nmysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);\ntry {\n    $conn = mysqli_connect('localhost', 'root', '', 'kino_gitbook_inf03');\n    mysqli_set_charset($conn, 'utf8mb4');\n\n    // Po walidacji $id jest liczbą, nie dowolnym tekstem z adresu.\n    $sql = 'SELECT imie, nazwisko, plik_awatara FROM aktorzy WHERE id_aktora = ' . $id;\n    $wynikAktora = mysqli_query($conn, $sql);\n    $aktor = mysqli_fetch_assoc($wynikAktora);\n\n    if (!$aktor) {\n        mysqli_close($conn);\n        http_response_code(404);\n        exit('Nie znaleziono aktora.');\n    }\n\n    $sql = 'SELECT f.tytul, f.rok_produkcji\n            FROM filmy f JOIN filmy_aktorzy fa ON f.id_filmu = fa.id_filmu\n            WHERE fa.id_aktora = ' . $id . ' ORDER BY f.rok_produkcji';\n    $wynikFilmow = mysqli_query($conn, $sql);\n    $filmy = mysqli_fetch_all($wynikFilmow, MYSQLI_ASSOC);\n    mysqli_close($conn);\n} catch (mysqli_sql_exception $blad) {\n    error_log($blad->getMessage());\n    exit('Nie udało się odczytać danych. Sprawdź połączenie i SQL.');\n}\n\n$podpis = $aktor['imie'] . ' ' . $aktor['nazwisko'];\n$plik = basename($aktor['plik_awatara']);\nif ($plik === '' || !is_file(__DIR__ . '/obrazy/' . $plik)) {\n    $plik = 'brak.svg';\n}\n$adresZdjecia = 'obrazy/' . rawurlencode($plik);\n?>\n<!doctype html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Szczegóły aktora</title>\n</head>\n<body>\n    <a href=\"index.php\">← Lista aktorów</a>\n    <h1><?= htmlspecialchars($podpis, ENT_QUOTES, 'UTF-8') ?></h1>\n    <img width=\"96\" height=\"96\" src=\"<?= $adresZdjecia ?>\" alt=\"\">\n    <h2>Filmy</h2>\n    <?php if ($filmy === []) { ?>\n        <p>Brak filmów.</p>\n    <?php } else { ?>\n        <ul>\n            <?php foreach ($filmy as $film) { ?>\n                <li><?= htmlspecialchars($film['tytul'], ENT_QUOTES, 'UTF-8') ?>\n                    (<?= (int) $film['rok_produkcji'] ?>)</li>\n            <?php } ?>\n        </ul>\n    <?php } ?>\n</body>\n</html>\n"
      }
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-dynamiczna-lista-odnosniki-get-i-obrazy-z-bazy-danych",
    "trace": [
      [
        "plik_awatara → src",
        "Baza przechowuje nazwę lena.svg. PHP dodaje obrazy/; sam obraz musi istnieć w folderze obok skryptu."
      ],
      [
        "id_aktora → href",
        "Odsyłacz dostaje numer z rekordu, np. aktor.php?id=1. Drugi plik czyta go jako parametr id, nie jako imię."
      ],
      [
        "WHERE i JOIN",
        "Warunek wybiera aktora. Drugie zapytanie dołącza jego filmy i nie pokazuje filmów pozostałych aktorów."
      ]
    ],
    "task": "Włącz listę, kliknij Lenę, a potem Adama. Sprawdź adres, obraz i tytuł filmu.",
    "result": "Lena (id=1) ma film Ciche jezioro, a Adam (id=2) ma film Droga do domu.",
    "preview": {
      "actors": [
        [
          "Lena Lis",
          "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij4KICA8cmVjdCB4PSIxIiB5PSIxIiB3aWR0aD0iNDYiIGhlaWdodD0iNDYiIHJ4PSIxMiIgZmlsbD0iIzMwNmI2NCIvPgogIDx0ZXh0IHg9IjI0IiB5PSIzMiIgZmlsbD0iI2ZmZmZmZiIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkw8L3RleHQ+Cjwvc3ZnPgo=",
          "Ciche jezioro"
        ],
        [
          "Adam Wilk",
          "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij4KICA8cmVjdCB4PSIxIiB5PSIxIiB3aWR0aD0iNDYiIGhlaWdodD0iNDYiIHJ4PSIxMiIgZmlsbD0iIzNlNTM4NSIvPgogIDx0ZXh0IHg9IjI0IiB5PSIzMiIgZmlsbD0iI2ZmZmZmZiIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkE8L3RleHQ+Cjwvc3ZnPgo=",
          "Droga do domu"
        ]
      ]
    },
    "note": "W ZIP katalog 11-kino zawiera oba pliki PHP, kino.sql oraz folder obrazy. Na www pokazujemy tylko przykładowy wynik; kliknięty PHP działa w XAMPP."
  }
];
