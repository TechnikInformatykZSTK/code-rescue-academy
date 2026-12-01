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
        "Dołącz polaczenie.php, wykonaj mysqli_query i zapisz wynik w zmiennej. Każde mysqli_fetch_assoc pobiera następny rekord."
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
    "code": "<?php\nrequire __DIR__ . '/polaczenie.php';\n\n$sql = 'SELECT tytul, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY miejsca DESC, tytul ASC';\n$wynik = mysqli_query($db, $sql);\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Wolne miejsca</title>\n</head>\n<body>\n<h1>Aktywne warsztaty</h1>\n<table>\n    <caption>Liczba miejsc według warsztatu</caption>\n    <thead>\n        <tr><th scope=\"col\">Warsztat</th><th scope=\"col\">Miejsca</th></tr>\n    </thead>\n    <tbody>\n        <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n            <tr>\n                <td><?= htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8') ?></td>\n                <td><?= (int) $wiersz['miejsca'] ?></td>\n            </tr>\n        <?php endwhile; ?>\n    </tbody>\n</table>\n<?php if (mysqli_num_rows($wynik) === 0): ?>\n    <p>Brak aktywnych warsztatów.</p>\n<?php endif; ?>\n</body>\n</html>\n<?php\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
  },
  {
    "id": "filtr",
    "title": "Warsztaty według kategorii",
    "filename": "kategorie_warsztatow.php",
    "concepts": "INNER JOIN · formularz GET · zapytanie przygotowane",
    "task": [
      "Pobierz opcje filtra z tabeli kategorie. Ustaw nazwę pola kategoria, a w value opcji wpisz identyfikator kategorii.",
      "W tabeli pokaż tytuł aktywnego warsztatu, nazwę kategorii i liczbę miejsc. Gdy wybrano kategorię, przekaż jej ID do zapytania jako parametr.",
      "Pierwsze wejście i opcja „Wszystkie” pokazują pełną listę. Nieprawidłowy parametr i pusty wynik mają różne komunikaty."
    ],
    "steps": [
      [
        "Ustal klucze w JOIN",
        "Powiąż warsztaty.kategoria_id z kategorie.id. Wyświetl kategorie.nazwa, a do formularza przekaż kategorie.id."
      ],
      [
        "Sprawdź parametr",
        "Pusty parametr oznacza „Wszystkie”. Odrzuć tablicę i wartości, które nie są dodatnią liczbą całkowitą."
      ],
      [
        "Połącz formularz z SQL",
        "Gdy jest poprawne ID, dołóż stały fragment AND k.id = ?. Przekaż zmienną za pomocą mysqli_stmt_bind_param z typem i."
      ],
      [
        "Zbuduj widok z wyniku",
        "Przypisz wyniki do zmiennych w kolejności z SELECT. Zbierz je w tablicy, a potem wygeneruj wiersze z foreach."
      ]
    ],
    "preview": {
      "caption": "Wynik dla ?kategoria=2",
      "headings": [
        "Warsztat",
        "Kategoria",
        "Miejsca"
      ],
      "rows": [
        [
          "Modelowanie 3D",
          "Projektowanie",
          10
        ]
      ]
    },
    "tests": [
      [
        "Brak parametru albo ?kategoria=",
        "3 aktywne warsztaty"
      ],
      [
        "?kategoria=2",
        "1 warsztat ze wskazanej kategorii"
      ],
      [
        "?kategoria=99",
        "Brak warsztatów w tej kategorii."
      ],
      [
        "?kategoria=abc lub ?kategoria[]=2",
        "Nieprawidłowa kategoria."
      ]
    ],
    "lesson": 13,
    "code": "<?php\nrequire __DIR__ . '/polaczenie.php';\n\n$surowaKategoria = $_GET['kategoria'] ?? '';\nif (!is_string($surowaKategoria)) {\n    $id = false;\n} elseif ($surowaKategoria === '') {\n    $id = null;\n} else {\n    $id = filter_var($surowaKategoria, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);\n}\n\n$kategorie = mysqli_query($db, 'SELECT id, nazwa FROM kategorie ORDER BY id');\n$warsztaty = [];\nif ($id !== false) {\n    $sql = 'SELECT w.tytul, k.nazwa AS kategoria, w.miejsca\n            FROM warsztaty AS w\n            INNER JOIN kategorie AS k ON w.kategoria_id = k.id\n            WHERE w.aktywny = 1';\n    if ($id !== null) {\n        $sql .= ' AND k.id = ?';\n    }\n    $sql .= ' ORDER BY w.id';\n\n    $stmt = mysqli_prepare($db, $sql);\n    if ($id !== null) {\n        mysqli_stmt_bind_param($stmt, 'i', $id);\n    }\n    mysqli_stmt_execute($stmt);\n    mysqli_stmt_bind_result($stmt, $tytul, $nazwa, $miejsca);\n    while (mysqli_stmt_fetch($stmt)) {\n        $warsztaty[] = ['tytul' => $tytul, 'kategoria' => $nazwa, 'miejsca' => $miejsca];\n    }\n    mysqli_stmt_close($stmt);\n}\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Kategorie warsztatów</title>\n</head>\n<body>\n<h1>Kategorie warsztatów</h1>\n<form method=\"get\">\n    <label for=\"kategoria\">Kategoria</label>\n    <select name=\"kategoria\" id=\"kategoria\">\n        <option value=\"\">Wszystkie</option>\n        <?php while ($opcja = mysqli_fetch_assoc($kategorie)): ?>\n            <option value=\"<?= (int) $opcja['id'] ?>\"<?= (int) $opcja['id'] === $id ? ' selected' : '' ?>>\n                <?= htmlspecialchars($opcja['nazwa'], ENT_QUOTES, 'UTF-8') ?>\n            </option>\n        <?php endwhile; ?>\n    </select>\n    <button type=\"submit\">Pokaż</button>\n</form>\n<?php if ($id === false): ?>\n    <p>Nieprawidłowa kategoria.</p>\n<?php elseif (!$warsztaty): ?>\n    <p>Brak warsztatów w tej kategorii.</p>\n<?php else: ?>\n    <table>\n        <caption>Warsztaty pasujące do filtra</caption>\n        <thead>\n            <tr><th scope=\"col\">Warsztat</th><th scope=\"col\">Kategoria</th><th scope=\"col\">Miejsca</th></tr>\n        </thead>\n        <tbody>\n            <?php foreach ($warsztaty as $wiersz): ?>\n                <tr>\n                    <td><?= htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8') ?></td>\n                    <td><?= htmlspecialchars($wiersz['kategoria'], ENT_QUOTES, 'UTF-8') ?></td>\n                    <td><?= (int) $wiersz['miejsca'] ?></td>\n                </tr>\n            <?php endforeach; ?>\n        </tbody>\n    </table>\n<?php endif; ?>\n</body>\n</html>\n<?php\nmysqli_free_result($kategorie);\nmysqli_close($db);\n"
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
    "code": "<?php\nrequire __DIR__ . '/polaczenie.php';\n\n$sql = 'SELECT w.tytul,\n               COUNT(z.id) AS liczba_zgloszen,\n               COALESCE(SUM(z.miejsca), 0) AS rezerwowane_miejsca\n        FROM warsztaty AS w\n        LEFT JOIN zgloszenia AS z ON z.warsztat_id = w.id\n        WHERE w.aktywny = 1\n        GROUP BY w.id, w.tytul\n        ORDER BY w.id';\n$wynik = mysqli_query($db, $sql);\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Raport zgłoszeń</title>\n</head>\n<body>\n<h1>Raport zgłoszeń</h1>\n<table>\n    <caption>Zgłoszenia według warsztatu</caption>\n    <thead>\n        <tr>\n            <th scope=\"col\">Warsztat</th>\n            <th scope=\"col\">Zgłoszenia</th>\n            <th scope=\"col\">Zarezerwowane miejsca</th>\n        </tr>\n    </thead>\n    <tbody>\n        <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n            <tr>\n                <td><?= htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8') ?></td>\n                <td><?= (int) $wiersz['liczba_zgloszen'] ?></td>\n                <td><?= (int) $wiersz['rezerwowane_miejsca'] ?></td>\n            </tr>\n        <?php endwhile; ?>\n    </tbody>\n</table>\n</body>\n</html>\n<?php\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
  },
  {
    "id": "zapis",
    "title": "Zapis grupy na warsztat",
    "filename": "zapis_zgloszenia.php",
    "concepts": "POST · walidacja · INSERT · przekierowanie po zapisie",
    "task": [
      "Przygotuj formularz POST z nazwą grupy, wyborem aktywnego warsztatu i liczbą miejsc od 1 do 5.",
      "Po stronie PHP odrzuć pustą nazwę, nieprawidłową liczbę miejsc i identyfikator nieaktywnego lub nieistniejącego warsztatu.",
      "Dodaj poprawne zgłoszenie do bazy i pokaż potwierdzenie. Odświeżenie potwierdzenia nie może tworzyć kolejnego wpisu."
    ],
    "steps": [
      [
        "Odczytaj i sprawdź pola",
        "Sprawdź metodę POST, usuń skrajne spacje z nazwy grupy i zweryfikuj zakres liczby miejsc."
      ],
      [
        "Wykonaj zapis zależny od stanu warsztatu",
        "INSERT ... SELECT znajdzie identyfikator tylko wśród aktywnych warsztatów. W bind_param typy sii odpowiadają grupie, liczbie miejsc i ID."
      ],
      [
        "Sprawdź efekt w bazie",
        "Po wykonaniu zapytania odczytaj affected_rows. Przy wartości 1 zapisz krótkie potwierdzenie w sesji i przekieruj na tę samą stronę przez 303."
      ],
      [
        "Sprawdź także błędne zgłoszenie",
        "Po udanym POST sprawdź nowy rekord w phpMyAdmin. Po odświeżeniu i po wysłaniu błędnych danych porównaj stan tabeli."
      ]
    ],
    "tests": [
      [
        "4ip · ID 2 · 3 miejsca",
        "Potwierdzenie i jeden nowy rekord."
      ],
      [
        "4ip · ID 4 · 3 miejsca",
        "Warsztat nieaktywny. Bez nowego rekordu."
      ],
      [
        "Pusta grupa lub 6 miejsc",
        "Komunikat walidacyjny. Bez nowego rekordu."
      ],
      [
        "Odśwież po potwierdzeniu",
        "Liczba rekordów się nie zwiększa."
      ]
    ],
    "lesson": 14,
    "code": "<?php\nsession_start();\nrequire __DIR__ . '/polaczenie.php';\n\n$komunikat = '';\n$sukces = ($_SESSION['zgloszenie_zapisane'] ?? false) === true;\nunset($_SESSION['zgloszenie_zapisane']);\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $sukces = false;\n    $wartosc = $_POST['grupa'] ?? '';\n    $grupa = is_string($wartosc) ? trim($wartosc) : '';\n    $id = filter_input(INPUT_POST, 'warsztat', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);\n    $miejsca = filter_input(INPUT_POST, 'miejsca', FILTER_VALIDATE_INT, [\n        'options' => ['min_range' => 1, 'max_range' => 5],\n    ]);\n\n    if ($grupa === '' || strlen($grupa) > 60 || !is_int($id) || !is_int($miejsca)) {\n        $komunikat = 'Podaj grupę, warsztat i liczbę miejsc od 1 do 5.';\n    } else {\n        $sql = 'INSERT INTO zgloszenia (warsztat_id, grupa, miejsca)\n                SELECT id, ?, ? FROM warsztaty\n                WHERE id = ? AND aktywny = 1';\n        $stmt = mysqli_prepare($db, $sql);\n        mysqli_stmt_bind_param($stmt, 'sii', $grupa, $miejsca, $id);\n        mysqli_stmt_execute($stmt);\n        $zapisano = mysqli_stmt_affected_rows($stmt) === 1;\n        mysqli_stmt_close($stmt);\n\n        if ($zapisano) {\n            mysqli_close($db);\n            $_SESSION['zgloszenie_zapisane'] = true;\n            header('Location: zapis_zgloszenia.php', true, 303);\n            exit;\n        }\n        $komunikat = 'Wybierz aktywny warsztat.';\n    }\n}\n\n$warsztaty = mysqli_query($db, 'SELECT id, tytul FROM warsztaty WHERE aktywny = 1 ORDER BY id');\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Zapisy na warsztaty</title>\n</head>\n<body>\n<h1>Zapisy na warsztaty</h1>\n<?php if ($sukces): ?>\n    <p>Zapisano zgłoszenie.</p>\n<?php elseif ($komunikat !== ''): ?>\n    <p><?= htmlspecialchars($komunikat, ENT_QUOTES, 'UTF-8') ?></p>\n<?php endif; ?>\n<form method=\"post\" action=\"zapis_zgloszenia.php\">\n    <p><label>Grupa <input name=\"grupa\" maxlength=\"60\" required></label></p>\n    <p><label>Warsztat\n        <select name=\"warsztat\" required>\n            <option value=\"\">Wybierz warsztat</option>\n            <?php while ($wiersz = mysqli_fetch_assoc($warsztaty)): ?>\n                <option value=\"<?= (int) $wiersz['id'] ?>\">\n                    <?= htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8') ?>\n                </option>\n            <?php endwhile; ?>\n        </select>\n    </label></p>\n    <p><label>Miejsca <input name=\"miejsca\" type=\"number\" min=\"1\" max=\"5\" required></label></p>\n    <button type=\"submit\">Zapisz</button>\n</form>\n</body>\n</html>\n<?php\nmysqli_free_result($warsztaty);\nmysqli_close($db);\n"
  }
];
