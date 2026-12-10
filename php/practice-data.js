globalThis.PhpPractice = [
  {
    "id": "tabela",
    "title": "Aktywne warsztaty w tabeli",
    "filename": "tabela_warsztatow.php",
    "concepts": "SELECT · WHERE · ORDER BY · tabela HTML",
    "task": [
      "Wybierz tytuł i liczbę miejsc tylko dla aktywnych warsztatów. Posortuj od największej liczby miejsc, a przy remisie alfabetycznie według tytułu.",
      "Umieść wyniki w tabeli z nagłówkami Warsztat i Miejsca. Każdy odczytany rekord ma dać jeden wiersz w tbody.",
      "Gdy zapytanie nie znajdzie żadnej pozycji, pokaż pod tabelą komunikat „Brak aktywnych warsztatów.”"
    ],
    "steps": [
      [
        "Sprawdź SELECT w phpMyAdmin",
        "Przygotuj warunek aktywny = 1 oraz ORDER BY miejsca DESC, tytul ASC. Zobacz, które rekordy zwraca kwerenda."
      ],
      [
        "Odbierz wynik w PHP",
        "Połącz się z bazą w tym skrypcie, wykonaj mysqli_query i zapisz wynik w zmiennej. Każde mysqli_fetch_assoc pobiera następny rekord."
      ],
      [
        "Wygeneruj tabelę",
        "Nagłówki w thead zapisz raz. W pętli wewnątrz tbody umieść całą parę <tr> i </tr> oraz po jednym <td> na każde pole."
      ],
      [
        "Przetestuj pusty wynik",
        "Zmień chwilowo warunek na aktywny = 1 AND miejsca > 100. Sprawdź komunikat i przywróć poprzedni warunek."
      ]
    ],
    "preview": {
      "caption": "Wynik po imporcie pracownia_php.sql",
      "headings": [
        "Warsztat",
        "Miejsca"
      ],
      "rows": [
        [
          "Robot mobilny",
          12
        ],
        [
          "Modelowanie 3D",
          10
        ],
        [
          "Lutowanie podstawowe",
          8
        ]
      ]
    },
    "lesson": 12,
    "code": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY miejsca DESC, tytul ASC';\n$wynik = mysqli_query($db, $sql);\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Wolne miejsca</title>\n</head>\n<body>\n<h1>Aktywne warsztaty</h1>\n<table>\n    <caption>Liczba miejsc według warsztatu</caption>\n    <thead>\n        <tr>\n            <th scope=\"col\">Warsztat</th>\n            <th scope=\"col\">Miejsca</th>\n        </tr>\n    </thead>\n    <tbody>\n        <?php\n        while ($wiersz = mysqli_fetch_assoc($wynik)) {\n            echo '<tr>';\n            echo '<td>' . htmlspecialchars($wiersz['tytul']) . '</td>';\n            echo '<td>' . $wiersz['miejsca'] . '</td>';\n            echo '</tr>';\n        }\n        ?>\n    </tbody>\n</table>\n<?php if (mysqli_num_rows($wynik) === 0): ?>\n    <p>Brak aktywnych warsztatów.</p>\n<?php endif; ?>\n</body>\n</html>\n<?php\nmysqli_free_result($wynik);\nmysqli_close($db);\n",
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/prezentacja-danych-w-postaci-listy-i-tabeli"
  },
  {
    "id": "filtr",
    "title": "Filtrowanie warsztatów formularzem GET",
    "filename": "kategorie_warsztatow.php",
    "concepts": "GET · WHERE · while",
    "task": [
      "Każda opcja wysyła numer kategorii. Odczytaj pole o nazwie kategoria.",
      "Na pierwszym wejściu pobierz aktywne warsztaty. Po wysłaniu formularza sprawdź, czy podano dodatnią liczbę całkowitą, i dopisz warunek kategoria_id.",
      "Pętla pobiera po jednym rekordzie. Wypisz tytuł i liczbę miejsc w osobnym akapicie dla każdego warsztatu."
    ],
    "steps": [
      [
        "Przygotuj formularz",
        "Każda opcja wysyła numer kategorii. Odczytaj pole o nazwie kategoria."
      ],
      [
        "Zbuduj zapytanie",
        "Na pierwszym wejściu pobierz aktywne warsztaty. Po wysłaniu formularza sprawdź, czy podano dodatnią liczbę całkowitą, i dopisz warunek kategoria_id."
      ],
      [
        "Wyświetl wynik",
        "Pętla pobiera po jednym rekordzie. Wypisz tytuł i liczbę miejsc w osobnym akapicie dla każdego warsztatu."
      ]
    ],
    "tests": [
      [
        "Pierwsze wejście",
        "3 akapity z warsztatami"
      ],
      [
        "Projektowanie",
        "Modelowanie 3D — 10"
      ],
      [
        "?kategoria=99",
        "Brak warsztatów w tej kategorii."
      ]
    ],
    "lesson": 13,
    "code": "<form method=\"get\">\n    <label>Kategoria\n        <select name=\"kategoria\">\n            <option value=\"1\">Robotyka</option>\n            <option value=\"2\">Projektowanie</option>\n            <option value=\"3\">Elektronika</option>\n        </select>\n    </label>\n    <button>Pokaż</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = \"SELECT tytul, miejsca FROM warsztaty WHERE aktywny = 1\";\nif (isset($_GET['kategoria'])) {\n    $id = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);\n    if ($id === false || $id === null || $id < 1) {\n        exit('Nieprawidłowa kategoria.');\n    }\n    $sql .= \" AND kategoria_id = \" . $id;\n}\n$sql .= \" ORDER BY id\";\n$wynik = mysqli_query($db, $sql);\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo '<p>' . htmlspecialchars($wiersz['tytul']) . ' — ' . $wiersz['miejsca'] . '</p>';\n}\nif (mysqli_num_rows($wynik) === 0) {\n    echo 'Brak warsztatów w tej kategorii.';\n}\nmysqli_close($db);\n",
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/filtrowanie-danych-z-bazy-formularz-z-kryteriami"
  },
  {
    "id": "raport",
    "title": "Raport zgłoszeń według warsztatu",
    "filename": "raport_zgloszen.php",
    "concepts": "LEFT JOIN · COUNT · SUM · GROUP BY",
    "setup": "Po pracownia_php.sql zaimportuj raz plik dane_raportu.sql. Jeśli wcześniej dodano zgłoszenia, sumy będą odpowiednio większe.",
    "task": [
      "Dla każdego aktywnego warsztatu policz liczbę zgłoszeń i sumę miejsc zarezerwowanych przez grupy.",
      "Zachowaj w raporcie warsztaty bez zgłoszeń. Przy braku zgłoszeń obie liczby mają wynosić 0.",
      "Pokaż dane w tabeli w kolejności rosnących identyfikatorów warsztatów."
    ],
    "steps": [
      [
        "Zacznij od warsztatów",
        "Użyj LEFT JOIN. Wiersz z tabeli warsztaty pozostanie w wyniku także wtedy, gdy brakuje pasującego zgłoszenia."
      ],
      [
        "Policz tylko zgłoszenia",
        "COUNT(z.id) liczy identyfikatory dopasowanych zgłoszeń. Przy braku dopasowania identyfikator jest NULL i nie zwiększa wyniku."
      ],
      [
        "Rozróżnij liczbę zgłoszeń i liczbę miejsc",
        "Jeden wpis jednej grupy może rezerwować kilka miejsc. Oblicz SUM(z.miejsca), a przy NULL pokaż 0 przez COALESCE."
      ],
      [
        "Zgrupuj i odczytaj aliasy",
        "Zgrupuj po w.id i w.tytul. W PHP użyj nazw liczba_zgloszen i rezerwowane_miejsca z zapytania jako kluczy tablicy."
      ]
    ],
    "preview": {
      "caption": "Wynik po zaimportowaniu przykładowych zgłoszeń",
      "headings": [
        "Warsztat",
        "Zgłoszenia",
        "Zarezerwowane miejsca"
      ],
      "rows": [
        [
          "Robot mobilny",
          2,
          5
        ],
        [
          "Modelowanie 3D",
          1,
          1
        ],
        [
          "Lutowanie podstawowe",
          0,
          0
        ]
      ]
    },
    "lesson": 12,
    "code": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT w.tytul,\n               COUNT(z.id) AS liczba_zgloszen,\n               COALESCE(SUM(z.miejsca), 0) AS rezerwowane_miejsca\n        FROM warsztaty AS w\n        LEFT JOIN zgloszenia AS z ON z.warsztat_id = w.id\n        WHERE w.aktywny = 1\n        GROUP BY w.id, w.tytul\n        ORDER BY w.id';\n$wynik = mysqli_query($db, $sql);\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Raport zgłoszeń</title>\n</head>\n<body>\n<h1>Raport zgłoszeń</h1>\n<table>\n    <caption>Zgłoszenia według warsztatu</caption>\n    <thead>\n        <tr>\n            <th scope=\"col\">Warsztat</th>\n            <th scope=\"col\">Zgłoszenia</th>\n            <th scope=\"col\">Zarezerwowane miejsca</th>\n        </tr>\n    </thead>\n    <tbody>\n        <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n            <tr>\n                <td><?= htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8') ?></td>\n                <td><?= (int) $wiersz['liczba_zgloszen'] ?></td>\n                <td><?= (int) $wiersz['rezerwowane_miejsca'] ?></td>\n            </tr>\n        <?php endwhile; ?>\n    </tbody>\n</table>\n</body>\n</html>\n<?php\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
  },
  {
    "id": "zapis",
    "title": "Dodawanie jednego zgłoszenia przez POST",
    "filename": "zapis_zgloszenia.php",
    "concepts": "POST · INSERT",
    "task": [
      "Jedno wysłanie formularza oznacza rezerwację jednego miejsca na warsztacie nr 2. Uczeń wpisuje tylko nazwę grupy.",
      "isset sprawdza, czy pole dotarło. trim usuwa spacje z początku i końca. Pokaż komunikat, gdy po ich usunięciu nazwa jest pusta.",
      "Znak ? oznacza miejsce na nazwę grupy. Litera s w bind_param oznacza tekst. execute wysyła gotowe polecenie do bazy."
    ],
    "steps": [
      [
        "Przygotuj formularz",
        "Jedno wysłanie formularza oznacza rezerwację jednego miejsca na warsztacie nr 2. Uczeń wpisuje tylko nazwę grupy."
      ],
      [
        "Odczytaj pole",
        "isset sprawdza, czy pole dotarło. trim usuwa spacje z początku i końca. Pokaż komunikat, gdy po ich usunięciu nazwa jest pusta."
      ],
      [
        "Wstaw wiersz",
        "Znak ? oznacza miejsce na nazwę grupy. Litera s w bind_param oznacza tekst. execute wysyła gotowe polecenie do bazy."
      ]
    ],
    "tests": [
      [
        "Pierwsze wejście",
        "Formularz, bez nowego rekordu"
      ],
      [
        "Wpisz 4ip i wyślij raz",
        "Zapisano grupę. W bazie warsztat_id = 2, grupa = 4ip, miejsca = 1."
      ],
      [
        "Wpisz same spacje",
        "Komunikat o nazwie. Bez nowego rekordu."
      ]
    ],
    "lesson": 14,
    "code": "<form method=\"post\">\n    <label>Nazwa grupy <input name=\"grupa\" maxlength=\"60\" required></label>\n    <button>Zapisz na Modelowanie 3D</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\nif (isset($_POST['grupa']) && is_string($_POST['grupa'])) {\n    $grupa = trim($_POST['grupa']);\n    if ($grupa === '' || mb_strlen($grupa) > 60) {\n        echo 'Wpisz nazwę grupy (1–60 znaków).';\n    } else {\n        $sql = \"INSERT INTO zgloszenia (warsztat_id, grupa, miejsca) VALUES (2, ?, 1)\";\n        $polecenie = mysqli_prepare($db, $sql);\n        mysqli_stmt_bind_param($polecenie, 's', $grupa);\n        mysqli_stmt_execute($polecenie);\n        mysqli_stmt_close($polecenie);\n        echo 'Zapisano grupę.';\n    }\n}\nmysqli_close($db);\n",
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/projekt-formularzy-przyklady/formularz-html-insert"
  },
  {
    "id": "tekst-w-html",
    "title": "Tekst z formularza lub bazy w HTML",
    "concepts": "Dodatkowe · echo i htmlspecialchars()",
    "lesson": 7,
    "bonus": true,
    "filename": "tekst_w_html.php",
    "code": "<?php\n// Obie wersje używają tylko napisu zapisanego w kodzie.\n$nazwa = 'Warsztat <b>PHP</b>';\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Tekst w HTML</title>\n</head>\n<body>\n    <h1>Jak przeglądarka odczytuje tekst?</h1>\n    <p>Zwykłe echo: <?php echo $nazwa; ?></p>\n    <p>Jako tekst: <?php echo htmlspecialchars($nazwa, ENT_QUOTES, 'UTF-8'); ?></p>\n</body>\n</html>\n",
    "setup": "Nie potrzebujesz MySQL. Zapisz plik w htdocs i otwórz go przez localhost. W obu wierszach porównujesz ten sam, stały napis.",
    "task": [
      "Porównaj oba wiersze. W którym PHP jest pogrubione, a w którym widzisz znaki <b> i </b>?",
      "W kodzie zmień napis na „Roboty & <b>druk 3D</b>”. Odśwież stronę, a potem zajrzyj do jej źródła i porównaj oba wiersze."
    ],
    "tests": [
      [
        "Zwykłe echo ze stałym napisem",
        "Przeglądarka traktuje <b> jako znacznik i pogrubia PHP."
      ],
      [
        "echo z htmlspecialchars()",
        "Widać dosłownie Warsztat <b>PHP</b>. W źródle strony zamiast znaku < występuje &lt;."
      ]
    ],
    "steps": [
      [
        "Najpierw zwykłe echo",
        "Wypisuje wartość. Jeśli napis zawiera znaczniki, przeglądarka może je odczytać jako HTML. Tutaj celowo używamy wyłącznie stałego napisu z kodu."
      ],
      [
        "Pierwszy argument: $nazwa",
        "To tekst do wyświetlenia. htmlspecialchars() zwraca wersję przygotowaną dla HTML, np. zmienia < na &lt; i & na &amp;. Nie zmienia zmiennej $nazwa."
      ],
      [
        "Drugi argument: ENT_QUOTES",
        "Poleca zamienić także oba rodzaje cudzysłowów: podwójny i apostrof. Jest to ważne również wtedy, gdy wypisujesz tekst w ujętym w cudzysłowy atrybucie HTML, np. value."
      ],
      [
        "Trzeci argument: UTF-8",
        "Wskazuje kodowanie wejściowego tekstu. W przykładzie strona i plik są zapisane w UTF-8, więc polskie znaki pozostają czytelne. Krótszy zapis z lekcji o formularzach korzysta z domyślnych ustawień PHP."
      ],
      [
        "Kiedy to stosować",
        "Gdy wypisujesz w HTML tekst wpisany przez użytkownika lub odczytany z bazy. Użyj funkcji przy wyświetlaniu, a nie przy zapisie danych. Nie zastępuje walidacji formularza ani parametrów zapytania SQL."
      ]
    ]
  },
  {
    "id": "sesje",
    "title": "Sesja: licznik w pracowni",
    "concepts": "Dodatkowe · session_start i $_SESSION",
    "lesson": 9,
    "filename": "sesje.php",
    "code": "<?php\nsession_start();\n\n$licznik = ($_SESSION['odwiedziny_pracowni'] ?? 0) + 1;\n$_SESSION['odwiedziny_pracowni'] = $licznik;\n\necho '<p>Odwiedziny w tej sesji: ' . $licznik . '</p>';\n",
    "task": [
      "Zapisz i uruchom skrypt przez localhost. Nie potrzebujesz MySQL.",
      "Odśwież stronę, potem otwórz ją w osobnym oknie prywatnym."
    ],
    "tests": [
      [
        "Pierwsze wejście w nowej sesji",
        "1"
      ],
      [
        "Odświeżenie w tej samej sesji",
        "2"
      ],
      [
        "Nowe okno prywatne",
        "1"
      ]
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-13-sesje-w-php",
    "bonus": true,
    "steps": [
      [
        "Uruchom sesję",
        "Zacznij od session_start(), przed wypisaniem HTML."
      ],
      [
        "Zapisz liczbę",
        "Dodaj jeden do licznika w tablicy $_SESSION."
      ]
    ]
  },
  {
    "id": "ciasteczko-od-zera",
    "title": "Pierwsze ciasteczko: zapamiętaj motyw",
    "concepts": "Krok po kroku · bez formularza i bez bazy",
    "lesson": 9,
    "filename": "motyw.php",
    "bonus": true,
    "startWithCode": true,
    "code": "<?php\nif (isset($_COOKIE['motyw'])) {\n    echo 'Przeglądarka pamięta motyw.';\n} else {\n    setcookie('motyw', 'ciemny', time() + 3600);\n    echo 'Zapisano motyw. Odśwież stronę.';\n}\n",
    "setup": "W XAMPP włącz tylko Apache. Pobierz motyw.php, zapisz w htdocs/php-inf03 i otwórz localhost/php-inf03/motyw.php.",
    "task": [
      "Otwórz plik bez żadnych zmian. Przeczytaj komunikat. Odśwież stronę i sprawdź, co się zmieniło.",
      "Zmień tylko napis „Przeglądarka pamięta motyw.” na „Motyw jest zapisany.”. Pobierz plik ponownie, zastąp go w htdocs i odśwież.",
      "Jeśli chcesz powtórzyć pierwsze wejście bez usuwania danych: otwórz plik w nowym oknie prywatnym. Ciasteczko z normalnego okna nie jest tam widoczne."
    ],
    "tests": [
      [
        "Pierwsze wejście, bez ciasteczka",
        "Zapisano motyw. Odśwież stronę."
      ],
      [
        "Odświeżenie w tej samej przeglądarce",
        "Przeglądarka pamięta motyw."
      ]
    ],
    "steps": [
      [
        "isset sprawdza, czy dane już przyszły",
        "Przy pierwszym wejściu przeglądarka nie wysyła ciasteczka motyw, więc PHP wykona część else."
      ],
      [
        "setcookie prosi przeglądarkę o zapamiętanie",
        "motyw to nazwa, ciemny to wartość, a time() + 3600 oznacza godzinę od teraz. Wywołanie musi być przed wypisaniem HTML."
      ],
      [
        "Po odświeżeniu przeglądarka odsyła ciasteczko",
        "Dopiero następne żądanie przyniesie motyw w tablicy $_COOKIE. Ten przykład tylko zapamiętuje ustawienie, nie zmienia kolorów strony."
      ]
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-12-ciasteczka-w-php"
  },
  {
    "id": "ciasteczka",
    "title": "Ciasteczko: licznik w przeglądarce",
    "concepts": "Dodatkowe · setcookie i $_COOKIE",
    "lesson": 9,
    "filename": "ciasteczka.php",
    "code": "<?php\n$poprzednia = filter_input(INPUT_COOKIE, 'pracownia_licznik', FILTER_VALIDATE_INT);\n$licznik = max(0, (int) $poprzednia) + 1;\n\nsetcookie('pracownia_licznik', (string) $licznik, time() + 3600);\n\necho '<p>Odwiedziny zapisane w przeglądarce: ' . $licznik . '</p>';\n",
    "task": [
      "Uruchom skrypt przez localhost. Włącz obsługę plików cookie.",
      "Odśwież stronę, a potem usuń ciasteczko pracownia_licznik w ustawieniach localhost."
    ],
    "tests": [
      [
        "Brak ciasteczka",
        "1"
      ],
      [
        "Odświeżenie po odebraniu ciasteczka",
        "2"
      ],
      [
        "Pierwsze wejście po usunięciu ciasteczka",
        "1"
      ]
    ],
    "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-12-ciasteczka-w-php",
    "bonus": true,
    "steps": [
      [
        "Odczytaj cookie",
        "Przed wysłaniem nagłówków sprawdź wartość z poprzedniego żądania."
      ],
      [
        "Ustaw nową wartość",
        "setcookie() wysyła instrukcję do przeglądarki. Bieżący wynik wyświetl z lokalnej zmiennej."
      ]
    ],
    "setup": "Najpierw możesz zrobić krótszy przykład „Pierwsze ciasteczko”. Tu ćwiczysz licznik, czyli następny krok.",
    "startExample": "ciasteczko-od-zera"
  }
];
