globalThis.PhpExamVariants = [
  {
    "id": "katalog",
    "title": "Katalog, obrazki i strona szczegółów",
    "lead": "Jedna kwerenda buduje listę wyboru. Druga daje karty z nazwą, zdjęciem oraz linkiem do konkretnego rekordu.",
    "steps": [
      [
        "Najpierw pokaż wszystkie kategorie",
        "Każda opcja ma dwa elementy: value to identyfikator z bazy, tekst między znacznikami to nazwa widoczna dla człowieka."
      ],
      [
        "Odbierz wybór i pobierz tylko pasujące rekordy",
        "GET przekazuje kategoria. Na pierwszym wejściu pole nie istnieje, więc przyjmujemy 1. Pytajnik w SQL jest miejscem na sprawdzony identyfikator; litera i oznacza liczbę całkowitą."
      ],
      [
        "Połącz dwie strony",
        "Link ma adres szczegoly.php?id=… i przekazuje identyfikator konkretnego warsztatu. W drugim pliku pytasz o jeden rekord. Brak rekordu i zły identyfikator to dwa osobne przypadki."
      ],
      [
        "Obrazek z nazwy zapisanej w bazie",
        "W bazie jest tylko nazwa pliku, np. robot.svg. Sam plik obrazka leży obok index.php."
      ]
    ],
    "try": "Najpierw otwórz katalog bez parametrów. Później wybierz Projektowanie i otwórz szczegóły. Sprawdź również Elektronikę.",
    "result": "Na początku dwie karty. Projektowanie pokazuje Druk 3D i cenę 40,00 zł w szczegółach. Elektronika pokazuje komunikat o braku rekordów.",
    "files": [
      {
        "name": "katalog/index.php",
        "text": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n\n$kategorie = mysqli_query($db, 'SELECT id, nazwa FROM kategorie ORDER BY nazwa');\n$kategoria = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);\nif ($kategoria === null) {\n    $kategoria = 1; // Pierwsze otwarcie, bez wyboru w adresie.\n}\n$wynik = null;\nif ($kategoria !== false && $kategoria > 0) {\n    $sql = 'SELECT id, tytul, obraz FROM warsztaty WHERE kategoria_id = ? ORDER BY tytul';\n    $stmt = mysqli_prepare($db, $sql);\n    mysqli_stmt_bind_param($stmt, 'i', $kategoria);\n    mysqli_stmt_execute($stmt);\n    $wynik = mysqli_stmt_get_result($stmt);\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Katalog warsztatów</title>\n<h1>Katalog warsztatów</h1>\n<form method=\"get\">\n    <label>Kategoria\n        <select name=\"kategoria\">\n            <?php while ($wiersz = mysqli_fetch_assoc($kategorie)): ?>\n                <option value=\"<?= (int) $wiersz['id'] ?>\"\n                    <?= (int) $wiersz['id'] === $kategoria ? 'selected' : '' ?>>\n                    <?= htmlspecialchars($wiersz['nazwa']) ?>\n                </option>\n            <?php endwhile; ?>\n        </select>\n    </label>\n    <button>Pokaż</button>\n</form>\n<?php if ($wynik === null): ?>\n    <p>Nieprawidłowa kategoria.</p>\n<?php elseif (mysqli_num_rows($wynik) === 0): ?>\n    <p>Brak warsztatów w tej kategorii.</p>\n<?php else: ?>\n    <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n        <article>\n            <h2><?= htmlspecialchars($wiersz['tytul']) ?></h2>\n            <img src=\"<?= htmlspecialchars(basename($wiersz['obraz'])) ?>\" alt=\"\" width=\"96\" height=\"48\">\n            <a href=\"szczegoly.php?id=<?= (int) $wiersz['id'] ?>\">Szczegóły</a>\n        </article>\n    <?php endwhile; ?>\n<?php endif; ?>\n<?php mysqli_close($db); ?>\n"
      },
      {
        "name": "katalog/szczegoly.php",
        "text": "<?php\n$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);\nif ($id === null || $id === false || $id < 1) {\n    exit('Podaj poprawny identyfikator warsztatu.');\n}\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n$stmt = mysqli_prepare($db, 'SELECT tytul, cena FROM warsztaty WHERE id = ?');\nmysqli_stmt_bind_param($stmt, 'i', $id);\nmysqli_stmt_execute($stmt);\n$warsztat = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Szczegóły</title>\n<?php if ($warsztat): ?>\n    <h1><?= htmlspecialchars($warsztat['tytul']) ?></h1>\n    <p>Cena: <?= number_format((float) $warsztat['cena'], 2, ',', ' ') ?> zł</p>\n<?php else: ?>\n    <p>Nie znaleziono warsztatu.</p>\n<?php endif; ?>\n<a href=\"index.php\">Wróć do katalogu</a>\n<?php mysqli_close($db); ?>\n"
      }
    ],
    "exam": [
      "INF.03-02-26.06-SG: link GET, tabela i lista z bazy",
      "https://zawodowe.edu.pl/arkusz-praktyczny/inf03-2026-czerwiec-02/arkusz.pdf#page=4"
    ],
    "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/formularz-z-lista-rozwijana-i-wyswietleniem-szczegolow"
  },
  {
    "id": "formularz",
    "title": "Formularz POST do osobnego pliku PHP",
    "lead": "Plik HTML pokazuje formularz. Oddzielny skrypt odbiera pola i dopiero wtedy zapisuje rekord.",
    "steps": [
      [
        "Sprawdź, dokąd idą pola",
        "action=\"zapis.php\" wybiera plik obsługujący formularz. method=\"post\" i name pól muszą pasować do sposobu, w jaki PHP je odczytuje."
      ],
      [
        "Waliduj każde wymagane pole",
        "Niezaznaczony checkbox nie wysyła swojego pola. Walidacja daty odrzuca m.in. dzień, którego nie ma w kalendarzu."
      ],
      [
        "Przekaż dane do zapytania",
        "Dwa znaki ? to pola na grupę i datę. W bind_param litery ss znaczą: dwa teksty. Żadne z tych pól nie jest wklejane w tekst SQL."
      ]
    ],
    "try": "Najpierw wyślij bez potwierdzenia. Następnie wpisz 4ip, wybierz 17.01.2027, zaznacz pole i wyślij.",
    "result": "Pierwsza próba nie zapisuje rekordu. Druga dodaje jedną rezerwację w tabeli rezerwacje dla warsztatu 1.",
    "files": [
      {
        "name": "rezerwacja/formularz.html",
        "text": "<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Rezerwacja</title>\n<h1>Zapis na Robot mobilny</h1>\n<form method=\"post\" action=\"zapis.php\">\n    <label>Grupa <input name=\"grupa\" required maxlength=\"30\"></label>\n    <label>Data <input name=\"data_wizyty\" type=\"date\" required></label>\n    <label><input name=\"zgoda\" type=\"checkbox\" value=\"tak\"> Potwierdzam zgłoszenie</label>\n    <button type=\"submit\">Zapisz</button>\n</form>\n"
      },
      {
        "name": "rezerwacja/zapis.php",
        "text": "<?php\nif ($_SERVER['REQUEST_METHOD'] !== 'POST') {\n    exit('Wróć do formularza i wyślij dane.');\n}\n\n$dane = filter_input(INPUT_POST, 'grupa', FILTER_UNSAFE_RAW);\n$grupa = is_string($dane) ? trim($dane) : '';\n$data = filter_input(INPUT_POST, 'data_wizyty', FILTER_UNSAFE_RAW);\n$zgoda = filter_input(INPUT_POST, 'zgoda', FILTER_UNSAFE_RAW);\n// Pole daty z HTML nie zastępuje walidacji na serwerze.\n$dzien = is_string($data) && preg_match('/^\\d{4}-\\d{2}-\\d{2}$/D', $data) ? DateTimeImmutable::createFromFormat('!Y-m-d', $data) : false;\nif ($grupa === '' || strlen($grupa) > 30 || !$dzien || $dzien->format('Y-m-d') !== $data || $zgoda !== 'tak') {\n    exit('Podaj grupę i poprawną datę oraz zaznacz potwierdzenie.');\n}\n\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n$stmt = mysqli_prepare($db, 'INSERT INTO rezerwacje (warsztat_id, grupa, data_wizyty) VALUES (1, ?, ?)');\nmysqli_stmt_bind_param($stmt, 'ss', $grupa, $data);\nmysqli_stmt_execute($stmt);\nmysqli_close($db);\necho 'Zapisano rezerwację.';\n"
      }
    ],
    "exam": [
      "INF.03-01-22.01-SG: rezerwacja restauracji",
      "https://www.sienaucze.pl/files/arkusze/inf03/2022-01-restauracja-wszystkie-smaki.pdf#page=4"
    ],
    "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/projekt-formularzy-przyklady/formularz-html-insert"
  },
  {
    "id": "szukaj",
    "title": "Szukaj po fragmencie tekstu i po cenie",
    "lead": "Dwa pola z jednego formularza stają się dwoma warunkami w zapytaniu.",
    "steps": [
      [
        "Zbuduj wzorzec z fragmentu nazwy",
        "Znaki % oznaczają dowolny ciąg znaków przed i po wpisanym fragmencie. Jeśli uczeń wpisze znak % lub _, w tym przykładzie mają one znaczenie wzorca SQL."
      ],
      [
        "Połącz dwa kryteria przez AND",
        "Rekord musi pasować nazwą do LIKE i mieć cenę nie większą niż limit. Osobno sprawdzamy, czy maksymalna cena jest poprawną liczbą."
      ],
      [
        "Zachowaj wpis i pokaż brak wyników",
        "W atrybucie value odtwarzamy wpis bez interpretowania tekstu jako HTML. Pusty wynik dostaje własny komunikat."
      ]
    ],
    "try": "Wpisz Druk oraz cenę 40. Zmień tylko cenę na 39.",
    "result": "Dla 40 widać Druk 3D. Dla 39 pojawia się Brak wyników.",
    "files": [
      {
        "name": "szukaj/index.php",
        "text": "<?php\n$tekst = filter_input(INPUT_GET, 'q', FILTER_UNSAFE_RAW);\n$q = is_string($tekst) ? trim($tekst) : '';\n$maks = filter_input(INPUT_GET, 'maks', FILTER_VALIDATE_INT);\nif ($maks === null) {\n    $maks = 100; // Pierwsze otwarcie lub brak kryterium w adresie.\n}\n$wynik = null;\nif ($maks !== false && $maks >= 0) {\n    $db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\n    mysqli_set_charset($db, 'utf8mb4');\n    $wzorzec = '%' . $q . '%';\n    $stmt = mysqli_prepare($db, 'SELECT tytul, cena FROM warsztaty WHERE tytul LIKE ? AND cena <= ? ORDER BY tytul');\n    mysqli_stmt_bind_param($stmt, 'si', $wzorzec, $maks);\n    mysqli_stmt_execute($stmt);\n    $wynik = mysqli_stmt_get_result($stmt);\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Szukaj warsztatów</title>\n<h1>Szukaj warsztatów</h1>\n<form method=\"get\">\n    <label>Nazwa <input name=\"q\" value=\"<?= htmlspecialchars($q) ?>\"></label>\n    <label>Cena do <input name=\"maks\" type=\"number\" min=\"0\" value=\"<?= (int) $maks ?>\"></label>\n    <button>Szukaj</button>\n</form>\n<?php if ($wynik === null): ?>\n    <p>Podaj poprawną maksymalną cenę.</p>\n<?php elseif (mysqli_num_rows($wynik) === 0): ?>\n    <p>Brak wyników.</p>\n<?php else: ?>\n    <ul>\n    <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n        <li><?= htmlspecialchars($wiersz['tytul']) ?> · <?= htmlspecialchars((string) $wiersz['cena']) ?> zł</li>\n    <?php endwhile; ?>\n    </ul>\n<?php endif; ?>\n<?php if (isset($db)) mysqli_close($db); ?>\n"
      }
    ],
    "exam": [
      "INF.03-09-25.06-SG: filtrowanie według kilku pól",
      "https://zawodowe.edu.pl/arkusz-praktyczny/inf03-2025-czerwiec-09/arkusz.pdf#page=4"
    ],
    "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/projekt-formularzy-przyklady/wyszukiwanie-danych-z-poziomu-formularza-search"
  },
  {
    "id": "koszyk",
    "title": "Koszyk: przycisk przy rekordzie, lista i suma",
    "lead": "Pętla tworzy jeden formularz na pozycję. Obsługa POST dodaje wybrany rekord, a SELECT liczy sumę.",
    "steps": [
      [
        "Przycisk musi wiedzieć, czego dotyczy",
        "Pole ukryte id wysyła numer warsztatu z bieżącej pozycji pętli. Nigdy nie pobieraj ceny z ukrytego pola; cena pochodzi z bazy."
      ],
      [
        "Nie dodawaj tego samego przez odświeżenie",
        "Po zapisie header przekierowuje na stronę GET. Wtedy odświeżenie odtwarza widok, a nie poprzednie wysłanie formularza."
      ],
      [
        "Nie pomyl listy z sumą",
        "JOIN łączy koszyk z ofertą. Pętla buduje listę, SUM dodaje cenę pomnożoną przez ilość dla każdej pozycji, a COALESCE daje 0 dla pustego koszyka."
      ]
    ],
    "try": "Na świeżej bazie dodaj 2 sztuki Robot mobilny i 1 sztukę Sterowanie silnikiem. Potem odśwież stronę.",
    "result": "Na liście są dwie pozycje, suma wynosi 95,00 zł. Odświeżenie nie dodaje kolejnej pozycji.",
    "files": [
      {
        "name": "koszyk/index.php",
        "text": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);\n    $ilosc = filter_input(INPUT_POST, 'ilosc', FILTER_VALIDATE_INT);\n    if ($id === null || $id === false || $id < 1 || $ilosc === null || $ilosc === false || $ilosc < 1 || $ilosc > 10) {\n        exit('Podaj poprawny identyfikator i liczbę od 1 do 10.');\n    }\n    // Zapisze wiersz tylko wtedy, gdy warsztat istnieje.\n    $stmt = mysqli_prepare($db, 'INSERT INTO koszyk (warsztat_id, ilosc) SELECT id, ? FROM warsztaty WHERE id = ?');\n    mysqli_stmt_bind_param($stmt, 'ii', $ilosc, $id);\n    mysqli_stmt_execute($stmt);\n    header('Location: index.php', true, 303); // Odświeżenie nie powtórzy INSERT.\n    exit;\n}\n$oferta = mysqli_query($db, 'SELECT id, tytul, cena FROM warsztaty ORDER BY id');\n$zakupy = mysqli_query($db, 'SELECT w.tytul, k.ilosc FROM koszyk k JOIN warsztaty w ON w.id = k.warsztat_id ORDER BY k.id');\n$raport = mysqli_query($db, 'SELECT COALESCE(SUM(w.cena * k.ilosc), 0) AS suma FROM koszyk k JOIN warsztaty w ON w.id = k.warsztat_id');\n$suma = mysqli_fetch_assoc($raport)['suma'];\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Koszyk warsztatów</title>\n<h1>Oferta</h1>\n<?php while ($wiersz = mysqli_fetch_assoc($oferta)): ?>\n    <form method=\"post\">\n        <p><?= htmlspecialchars($wiersz['tytul']) ?> · <?= htmlspecialchars((string) $wiersz['cena']) ?> zł</p>\n        <input type=\"hidden\" name=\"id\" value=\"<?= (int) $wiersz['id'] ?>\">\n        <label>Ilość <input name=\"ilosc\" type=\"number\" min=\"1\" max=\"10\" value=\"1\" required></label>\n        <button>Dodaj do koszyka</button>\n    </form>\n<?php endwhile; ?>\n<h2>Koszyk</h2>\n<ol>\n    <?php while ($produkt = mysqli_fetch_assoc($zakupy)): ?>\n        <li><?= htmlspecialchars($produkt['tytul']) ?> × <?= (int) $produkt['ilosc'] ?></li>\n    <?php endwhile; ?>\n</ol>\n<p>Suma: <?= number_format((float) $suma, 2, ',', ' ') ?> zł</p>\n<?php mysqli_close($db); ?>\n"
      }
    ],
    "exam": [
      "INF.03-05-26.06-SG: oferta i koszyk",
      "https://zawodowe.edu.pl/arkusz-praktyczny/inf03-2026-czerwiec-05/arkusz.pdf#page=4"
    ]
  },
  {
    "id": "korekta",
    "title": "UPDATE i DELETE: zmień lub usuń jeden rekord",
    "lead": "Dwa przyciski wybierają operację. Identyfikator ogranicza ją do jednego rekordu.",
    "steps": [
      [
        "Odczytaj, który przycisk kliknięto",
        "Oba przyciski mają name=\"operacja\", ale wysyłają różne value. Przed zapisem PHP sprawdza poprawność ID."
      ],
      [
        "Najpierw sprawdź warunek WHERE",
        "UPDATE zmienia nazwę grupy. DELETE usuwa rekord. W obu zapytaniach WHERE id = ? ogranicza zasięg. Nigdy nie ćwicz na prawdziwych danych."
      ],
      [
        "Sprawdź odmienny wariant z arkusza",
        "Arkusz może polecić link z identyfikatorem. Na egzaminie czytaj dokładnie wymaganą metodę; w zwykłej aplikacji nie usuwaj danych po samym wejściu w link GET. Tutaj używamy POST i potwierdzenia."
      ]
    ],
    "try": "Na świeżej bazie zmień grupę rezerwacji 1 na 5ip. Potem spróbuj usunąć 2 bez potwierdzenia, a na końcu z potwierdzeniem.",
    "result": "Zmieni się tylko grupa rekordu 1. Rekord 2 znika dopiero po potwierdzonym poleceniu.",
    "files": [
      {
        "name": "korekta/index.php",
        "text": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n$komunikat = '';\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);\n    $operacja = filter_input(INPUT_POST, 'operacja', FILTER_UNSAFE_RAW);\n    $dane = filter_input(INPUT_POST, 'grupa', FILTER_UNSAFE_RAW);\n    $grupa = is_string($dane) ? trim($dane) : '';\n    if ($id === null || $id === false || $id < 1) {\n        $komunikat = 'Podaj poprawny identyfikator.';\n    } elseif ($operacja === 'zmien' && $grupa !== '' && strlen($grupa) <= 30) {\n        $stmt = mysqli_prepare($db, 'UPDATE rezerwacje SET grupa = ? WHERE id = ?');\n        mysqli_stmt_bind_param($stmt, 'si', $grupa, $id);\n    } elseif ($operacja === 'usun' && isset($_POST['potwierdz'])) {\n        $stmt = mysqli_prepare($db, 'DELETE FROM rezerwacje WHERE id = ?');\n        mysqli_stmt_bind_param($stmt, 'i', $id);\n    } else {\n        $komunikat = 'Podaj nazwę nowej grupy albo potwierdź usunięcie.';\n    }\n    if (isset($stmt)) {\n        mysqli_stmt_execute($stmt);\n        $komunikat = mysqli_stmt_affected_rows($stmt) > 0 ? 'Zmieniono dane.' : 'Nie zmieniono żadnego rekordu.';\n    }\n}\n$wynik = mysqli_query($db, 'SELECT id, grupa FROM rezerwacje ORDER BY id');\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Korekta danych ćwiczeniowych</title>\n<h1>Korekta rezerwacji</h1>\n<p><?= htmlspecialchars($komunikat) ?></p>\n<ul>\n    <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n        <li><?= (int) $wiersz['id'] ?>: <?= htmlspecialchars($wiersz['grupa']) ?></li>\n    <?php endwhile; ?>\n</ul>\n<form method=\"post\">\n    <label>ID rezerwacji <input name=\"id\" type=\"number\" min=\"1\" required></label>\n    <label>Nowa grupa <input name=\"grupa\" maxlength=\"30\"></label>\n    <button name=\"operacja\" value=\"zmien\">Zmień grupę</button>\n    <label><input type=\"checkbox\" name=\"potwierdz\" value=\"tak\"> Potwierdzam usunięcie</label>\n    <button name=\"operacja\" value=\"usun\">Usuń rezerwację</button>\n</form>\n<?php mysqli_close($db); ?>\n"
      }
    ],
    "exam": [
      "INF.03-06-25.06-SG: aktualizacja rezerwacji książki",
      "https://zawodowe.edu.pl/arkusz-praktyczny/inf03-2025-czerwiec-06/arkusz.pdf#page=4"
    ],
    "more": [
      "INF.03-04-25.06-SG: identyfikator rekordu do usunięcia",
      "https://zawodowe.edu.pl/arkusz-praktyczny/inf03-2025-czerwiec-04/arkusz.pdf#page=4"
    ],
    "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/projekt-formularzy-przyklady/update-zmiana-danych"
  },
  {
    "id": "panel",
    "title": "Logowanie, sesja, lista PDF i wylogowanie",
    "lead": "Formularz sprawdza przykładowe konto. Kolejne strony sprawdzają, czy jego identyfikator jest w sesji.",
    "steps": [
      [
        "Nie wysyłaj HTML przed sesją i przekierowaniem",
        "session_start() odczytuje dane sesji. header podaje adres następnej strony, a exit kończy działanie bieżącego pliku."
      ],
      [
        "Oddziel hasło od identyfikatora konta",
        "password_verify sprawdza hasło na podstawie hasza z ćwiczeniowej bazy. Do sesji trafia tylko numer konta. W arkuszu sposób sprawdzenia może być inny, np. podane wartości testowe."
      ],
      [
        "Zabezpiecz każdy adres osobno",
        "panel.php i material.php sprawdzają sesję przed odczytem bazy. Lista linków powstaje z rekordów. W przykładzie pliki nie są podawane w adresie; PHP wybiera jeden z dwóch znanych plików po ID."
      ],
      [
        "Sprawdź wylogowanie",
        "Użyj przycisku. Wylogowanie usuwa dane sesji. Ponowne otwarcie panelu prowadzi do formularza."
      ]
    ],
    "try": "Otwórz panel.php bez logowania. Potem zaloguj się testowym kontem uczen / Proba123, pobierz kartę i wyloguj się.",
    "result": "Bez sesji trafiasz do logowania. Po poprawnym logowaniu widać dwie karty PDF; po wylogowaniu panel znów wymaga logowania.",
    "files": [
      {
        "name": "panel/logowanie.php",
        "text": "<?php\nsession_start();\n$komunikat = '';\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $login = filter_input(INPUT_POST, 'login', FILTER_UNSAFE_RAW);\n    $haslo = filter_input(INPUT_POST, 'haslo', FILTER_UNSAFE_RAW);\n    if (is_string($login) && is_string($haslo)) {\n        $db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\n        mysqli_set_charset($db, 'utf8mb4');\n        $stmt = mysqli_prepare($db, 'SELECT id, haslo_hash FROM konta WHERE login = ?');\n        mysqli_stmt_bind_param($stmt, 's', $login);\n        mysqli_stmt_execute($stmt);\n        $konto = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));\n        mysqli_close($db);\n\n        if ($konto && password_verify($haslo, $konto['haslo_hash'])) {\n            session_regenerate_id(true);\n            $_SESSION['konto_id'] = (int) $konto['id'];\n            header('Location: panel.php');\n            exit;\n        }\n    }\n    $komunikat = 'Niepoprawny login lub hasło.';\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Logowanie</title>\n<h1>Logowanie do pracowni</h1>\n<p><?= htmlspecialchars($komunikat) ?></p>\n<form method=\"post\">\n    <label>Login <input name=\"login\" required></label>\n    <label>Hasło <input name=\"haslo\" type=\"password\" required></label>\n    <button>Zaloguj</button>\n</form>\n"
      },
      {
        "name": "panel/panel.php",
        "text": "<?php\nsession_start();\nif (!isset($_SESSION['konto_id'])) {\n    header('Location: logowanie.php');\n    exit;\n}\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n$wynik = mysqli_query($db, 'SELECT id, tytul FROM materialy ORDER BY id');\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Panel ucznia</title>\n<h1>Panel ucznia</h1>\n<p>Identyfikator konta: <?= (int) $_SESSION['konto_id'] ?></p>\n<ul>\n    <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n        <li><a href=\"material.php?id=<?= (int) $wiersz['id'] ?>\"><?= htmlspecialchars($wiersz['tytul']) ?></a></li>\n    <?php endwhile; ?>\n</ul>\n<?php mysqli_close($db); ?>\n<form method=\"post\" action=\"wyloguj.php\"><button>Wyloguj</button></form>\n"
      },
      {
        "name": "panel/material.php",
        "text": "<?php\nsession_start();\nif (!isset($_SESSION['konto_id'])) {\n    header('Location: logowanie.php');\n    exit;\n}\n$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);\nif ($id === null || $id === false || $id < 1) {\n    http_response_code(404);\n    exit('Nie znaleziono materiału.');\n}\n\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n$stmt = mysqli_prepare($db, 'SELECT plik FROM materialy WHERE id = ?');\nmysqli_stmt_bind_param($stmt, 'i', $id);\nmysqli_stmt_execute($stmt);\n$material = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));\nmysqli_close($db);\n\n// Ćwiczenie ma dwa z góry znane pliki. Parametr z adresu jest tylko identyfikatorem.\n$pliki = ['robotyka.pdf', 'projektowanie.pdf'];\nif (!$material || !in_array($material['plik'], $pliki, true)) {\n    http_response_code(404);\n    exit('Nie znaleziono materiału.');\n}\nheader('Content-Type: application/pdf');\nheader('Content-Disposition: attachment; filename=\"' . $material['plik'] . '\"');\nreadfile(__DIR__ . '/pliki/' . $material['plik']);\n"
      },
      {
        "name": "panel/wyloguj.php",
        "text": "<?php\nif ($_SERVER['REQUEST_METHOD'] !== 'POST') {\n    header('Location: logowanie.php');\n    exit;\n}\nsession_start();\n$_SESSION = [];\nsession_destroy();\nheader('Location: logowanie.php', true, 303);\nexit;\n"
      }
    ],
    "exam": [
      "INF.03-10-26.06-SG: osobne pliki, sesja i materiały",
      "https://zawodowe.edu.pl/arkusz-praktyczny/inf03-2026-czerwiec-10/arkusz.pdf#page=4"
    ],
    "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-13-sesje-w-php"
  },
  {
    "id": "terminy",
    "title": "Zakres dat, pierwsze wejście i format wyniku",
    "lead": "Formularz ma dwa pola typu date. Strona ma sensowny wynik także przed wysłaniem.",
    "steps": [
      [
        "Ustal, co ma się wyświetlić na początku",
        "Domyślny zakres to styczeń. Dopiero POST zastępuje wartości zakresem ucznia."
      ],
      [
        "Odróżnij zapis w bazie od zapisu dla człowieka",
        "SQL porównuje daty zapisane jako RRRR-MM-DD. PHP wyświetla dzień, miesiąc i rok w formacie DD.MM.RRRR."
      ],
      [
        "Sprawdź obie daty i ich kolejność",
        "Funkcja porównuje tekst z odczytaną datą, więc odrzuci nieistniejący dzień. Dopiero potem BETWEEN może dobrać rekordy, wliczając oba końce przedziału."
      ]
    ],
    "try": "Na świeżej bazie zawęź daty do 16.01.2027. Potem wskaż datę końcową wcześniejszą niż początkowa.",
    "result": "Pierwsza próba pokazuje jedną rezerwację (4ip). Odwrócony zakres daje czytelny komunikat.",
    "files": [
      {
        "name": "terminy/index.php",
        "text": "<?php\n$od = '2027-01-01';\n$do = '2027-01-31'; // Domyślny zakres przy pierwszym wejściu.\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $od = filter_input(INPUT_POST, 'od', FILTER_UNSAFE_RAW);\n    $do = filter_input(INPUT_POST, 'do', FILTER_UNSAFE_RAW);\n}\nfunction poprawnaData($tekst)\n{\n    if (!is_string($tekst) || !preg_match('/^\\d{4}-\\d{2}-\\d{2}$/D', $tekst)) {\n        return false;\n    }\n    $data = DateTimeImmutable::createFromFormat('!Y-m-d', $tekst);\n    return $data !== false && $data->format('Y-m-d') === $tekst;\n}\n\n$wynik = null;\nif (poprawnaData($od) && poprawnaData($do) && $od <= $do) {\n    $db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\n    mysqli_set_charset($db, 'utf8mb4');\n    $sql = 'SELECT grupa, data_wizyty FROM rezerwacje WHERE data_wizyty BETWEEN ? AND ? ORDER BY data_wizyty';\n    $stmt = mysqli_prepare($db, $sql);\n    mysqli_stmt_bind_param($stmt, 'ss', $od, $do);\n    mysqli_stmt_execute($stmt);\n    $wynik = mysqli_stmt_get_result($stmt);\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Terminy</title>\n<h1>Rezerwacje w wybranym terminie</h1>\n<form method=\"post\">\n    <label>Od <input name=\"od\" type=\"date\" required></label>\n    <label>Do <input name=\"do\" type=\"date\" required></label>\n    <button>Pokaż</button>\n</form>\n<?php if ($wynik === null): ?>\n    <p>Wpisz poprawny zakres dat.</p>\n<?php else: ?>\n    <p>Liczba rezerwacji: <?= mysqli_num_rows($wynik) ?></p>\n    <ul>\n    <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n        <li><?= htmlspecialchars($wiersz['grupa']) ?> · <?= date('d.m.Y', strtotime($wiersz['data_wizyty'])) ?></li>\n    <?php endwhile; ?>\n    </ul>\n    <?php mysqli_close($db); ?>\n<?php endif; ?>\n"
      }
    ],
    "exam": [
      "INF.03-08-25.01-SG: dwa pola dat i wynik domyślny",
      "https://www.toloki.pl/egzamin/Egzamin%20INF.03%20STYCZEN%202025/INF.03-08-25.01-SG/inf_03_2025_01_08_SG.pdf#page=4"
    ],
    "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/przydatne-funkcje-w-pracy-z-formularzami-w-php-dodatkowe/funkcje-daty-i-czasu-w-php"
  },
  {
    "id": "agregaty",
    "title": "Raport: JOIN, grupowanie, liczba i średnia",
    "lead": "Baza oblicza wartości dla każdej kategorii, a PHP tylko zamienia wiersze wyniku na tabelę.",
    "steps": [
      [
        "Najpierw sprawdź samo SELECT w phpMyAdmin",
        "Potrzebujesz jednego wiersza na kategorię. GROUP BY grupuje rekordy, a LEFT JOIN pozostawia nawet pustą kategorię."
      ],
      [
        "Policz rzeczywiste rekordy",
        "COUNT(w.id) liczy identyfikatory warsztatów. COUNT(*) policzyłby też pusty wiersz powstały przy LEFT JOIN."
      ],
      [
        "Obsłuż puste obliczenie i sformatuj liczbę",
        "AVG dla pustej kategorii zwraca NULL. Wtedy w tabeli wyświetlamy Brak zamiast udawać, że średnia to zero."
      ]
    ],
    "try": "Porównaj liczbę i średnią dla Robotyki, Projektowania i Elektroniki bez zmiany kodu.",
    "result": "Robotyka: 2 i 30,00 zł. Projektowanie: 1 i 40,00 zł. Elektronika: 0 i Brak.",
    "files": [
      {
        "name": "raport/index.php",
        "text": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n\n// LEFT JOIN zachowuje kategorię również wtedy, gdy nie ma warsztatów.\n$sql = 'SELECT k.nazwa, COUNT(w.id) AS liczba, AVG(w.cena) AS srednia\n        FROM kategorie k LEFT JOIN warsztaty w ON w.kategoria_id = k.id\n        GROUP BY k.id, k.nazwa ORDER BY k.id';\n$wynik = mysqli_query($db, $sql);\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Raport oferty</title>\n<h1>Raport według kategorii</h1>\n<table>\n    <thead><tr><th>Kategoria</th><th>Liczba</th><th>Średnia cena</th></tr></thead>\n    <tbody>\n        <?php while ($wiersz = mysqli_fetch_assoc($wynik)): ?>\n            <tr>\n                <td><?= htmlspecialchars($wiersz['nazwa']) ?></td>\n                <td><?= (int) $wiersz['liczba'] ?></td>\n                <td><?= $wiersz['srednia'] === null ? 'Brak' : number_format((float) $wiersz['srednia'], 2, ',', ' ') . ' zł' ?></td>\n            </tr>\n        <?php endwhile; ?>\n    </tbody>\n</table>\n<?php mysqli_close($db); ?>\n"
      }
    ]
  },
  {
    "id": "plik",
    "title": "Harmonogram w HTML i zapis do pliku TXT",
    "lead": "Jedna tablica linii służy do wyświetlenia akapitów oraz zapisania pliku bez znaczników HTML.",
    "steps": [
      [
        "Zbuduj linię z każdego rekordu",
        "Data i tytuł tworzą jeden napis. Dodaj go do tablicy $linie."
      ],
      [
        "Rozdziel format strony od formatu pliku",
        "Na stronie echo pokazuje tekst w akapicie. W pliku implode łączy linie znakiem nowego wiersza, bez znaczników HTML."
      ],
      [
        "Podaj stałą nazwę i sprawdź wynik zapisu",
        "file_put_contents zapisuje i nadpisuje harmonogram.txt. False znaczy, że serwer nie mógł zapisać pliku. Zapis wykonuje dopiero przycisk."
      ]
    ],
    "try": "Najpierw odczytaj listę. Kliknij Zapisz plik TXT i otwórz zapisany plik.",
    "result": "Na świeżej bazie są dwie linie z datą i tytułem. W TXT nie ma znaczników HTML.",
    "files": [
      {
        "name": "plik/index.php",
        "text": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = 'SELECT r.data_wizyty, w.tytul FROM rezerwacje r\n        JOIN warsztaty w ON w.id = r.warsztat_id ORDER BY r.data_wizyty, r.id';\n$wynik = mysqli_query($db, $sql);\n$linie = [];\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    $linie[] = $wiersz['data_wizyty'] . ' ' . $wiersz['tytul'];\n}\nmysqli_close($db);\n\n$komunikat = '';\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $tekst = $linie ? implode(PHP_EOL, $linie) . PHP_EOL : '';\n    $zapisano = file_put_contents(__DIR__ . '/harmonogram.txt', $tekst, LOCK_EX);\n    $komunikat = $zapisano === false ? 'Nie udało się zapisać pliku.' : 'Zapisano harmonogram.txt.';\n}\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Harmonogram</title>\n<h1>Harmonogram</h1>\n<?php foreach ($linie as $linia): ?>\n    <p><?= htmlspecialchars($linia) ?></p>\n<?php endforeach; ?>\n<form method=\"post\"><button>Zapisz plik TXT</button></form>\n<p><?= htmlspecialchars($komunikat) ?></p>\n<?php if (is_file(__DIR__ . '/harmonogram.txt')): ?>\n    <a href=\"harmonogram.txt\" download>Pobierz ostatni zapis</a>\n<?php endif; ?>\n"
      }
    ],
    "exam": [
      "INF.03-05-25.01-SG: akapity i plik z harmonogramem",
      "https://zawodowe.edu.pl/arkusz-praktyczny/inf03-2025-styczen-05/arkusz.pdf#page=4"
    ]
  },
  {
    "id": "losowanie",
    "title": "Dwa rekordy bez pętli i losowy wybór",
    "lead": "Zapytanie ustala kolejność i liczbę wierszy. Każde wywołanie mysqli_fetch_assoc() bierze następny wiersz.",
    "steps": [
      [
        "Zleć wybór bazie",
        "Dla tej małej tabeli ORDER BY RAND() ustawia losową kolejność, a LIMIT 2 ogranicza wynik do dwóch pozycji."
      ],
      [
        "Nie zaczynaj pętli, jeśli potrzebujesz dwóch osobnych pól",
        "Pierwsze wywołanie odczytuje pierwszy wiersz, drugie kolejny. Jeśli w tabeli jest mniej danych, osobno obsłuż brak wiersza."
      ],
      [
        "Dobierz narzędzie do polecenia",
        "Dla jednego wiersza wystarczy jeden odczyt. Dla dowolnej liczby wierszy użyj pętli, jak w lekcji 12."
      ]
    ],
    "try": "Odśwież kilka razy. Następnie dla próby ustaw LIMIT 1.",
    "result": "Dwa pobrane warsztaty są różne. Po zmianie limitu drugi wiersz wyświetla Brak.",
    "files": [
      {
        "name": "losowanie/index.php",
        "text": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'inf03_proby');\nmysqli_set_charset($db, 'utf8mb4');\n$wynik = mysqli_query($db, 'SELECT tytul FROM warsztaty ORDER BY RAND() LIMIT 2');\n\n// Gdy zadanie mówi o dwóch pozycjach osobno, możesz pobrać dwa razy po jednym wierszu.\n$pierwszy = mysqli_fetch_assoc($wynik);\n$drugi = mysqli_fetch_assoc($wynik);\n?>\n<!doctype html>\n<html lang=\"pl\">\n<meta charset=\"UTF-8\">\n<title>Losowanie warsztatów</title>\n<h1>Propozycje zajęć</h1>\n<p>Pierwsza: <?= $pierwszy ? htmlspecialchars($pierwszy['tytul']) : 'Brak' ?></p>\n<p>Druga: <?= $drugi ? htmlspecialchars($drugi['tytul']) : 'Brak' ?></p>\n<?php mysqli_close($db); ?>\n"
      }
    ],
    "exam": [
      "INF.03-01-26.01-SG: różne sposoby pobierania rekordów",
      "https://arkusze.pl/zawodowy/inf03-2026-styczen-egzamin-zawodowy-praktyczny.pdf#page=4"
    ]
  }
];
