globalThis.PhpExplain = {
  "lessons": {
    "pierwszy-skrypt": {
      "title": "Pierwsze 4 rzeczy w kodzie",
      "code": "<?php\n$imie = 'Anna';\necho 'Witaj, ' . $imie;\n",
      "rows": [
        [
          "<?php",
          "Otwiera blok wykonywany przez PHP. W pliku zawierającym tylko PHP końcowy znacznik ?> zwykle pomijamy. Nie wypisuj tej linijki osobnym echo."
        ],
        [
          "$imie = 'Anna';",
          "Znak $ zaczyna nazwę zmiennej. = zapisuje do niej tekst Anna; apostrofy wyznaczają początek i koniec tekstu, nie stają się jego częścią."
        ],
        [
          "'Witaj, ' . $imie",
          "Kropka skleja napis po lewej i wartość zmiennej po prawej. Spacja po przecinku jest w tekście, nie dodaje jej kropka."
        ],
        [
          "echo",
          "Wysyła wynik do przeglądarki. Średnik kończy instrukcję; nie pojawia się na stronie."
        ]
      ],
      "expected": "Witaj, Anna",
      "prompt": "Zmień tylko Anna na Ola. Co zobaczysz?",
      "answer": "Witaj, Ola. Zmieniła się wartość zmiennej, nie instrukcja echo."
    },
    "zmienne": {
      "title": "Najpierw dane, potem obliczenie, na końcu wynik",
      "code": "<?php\n$cena = 4.5;\n$sztuki = 3;\n$kwota = $cena * $sztuki;\necho 'Koszt: ' . $kwota . ' zł';\n",
      "rows": [
        [
          "$cena = 4.5;",
          "Liczbę ułamkową w kodzie zapisujemy z kropką. Bez cudzysłowów jest to liczba, nie tekst."
        ],
        [
          "$sztuki = 3;",
          "Trzy to liczba całkowita. Znak = zapisuje ją pod nazwą $sztuki."
        ],
        [
          "$cena * $sztuki",
          "Gwiazdka mnoży. PHP najpierw oblicza wartość po prawej stronie =, potem zapisuje ją w $kwota."
        ],
        [
          "'Koszt: ' . $kwota . ' zł'",
          "Kropki tutaj sklejają trzy części. W $kwota nadal jest liczba, a do przeglądarki idzie napis."
        ]
      ],
      "expected": "Koszt: 13.5 zł",
      "prompt": "Co zobaczysz, gdy $sztuki = 2?",
      "answer": "Koszt: 9 zł. Wzór zostawiasz bez zmian."
    },
    "warunki": {
      "title": "Prześledź obie gałęzie",
      "code": "<?php\n$ocena = 4;\nif ($ocena === 5) {\n    echo 'Bardzo dobrze';\n} elseif ($ocena === 4) {\n    echo 'Dobrze';\n} else {\n    echo 'Inna ocena';\n}\n",
      "rows": [
        [
          "$ocena = 4;",
          "Ustawiamy wartość do próby. To przypisanie, nie pytanie o równość."
        ],
        [
          "if ($ocena === 5)",
          "W nawiasach jest pytanie: czy wartość i typ zgadzają się z liczbą 5? Dla 4 odpowiedź brzmi nie."
        ],
        [
          "elseif ($ocena === 4)",
          "PHP sprawdzi ten warunek dlatego, że pierwszy nie przeszedł. Dla 4 wykona ten blok."
        ],
        [
          "} else {",
          "Jeżeli żaden warunek nie pasuje, uruchomi się kod w ostatnich klamrach. W tym przykładzie wypisze się tylko jeden komunikat."
        ]
      ],
      "expected": "Dobrze",
      "prompt": "Podstaw liczbę 3. Który blok się wykona?",
      "answer": "Blok else. Wynik to Inna ocena."
    },
    "petle": {
      "title": "Policz obroty pętli na kartce",
      "code": "<?php\n$i = 1;\nwhile ($i <= 3) {\n    echo $i . ' ';\n    $i++;\n}\n",
      "rows": [
        [
          "$i = 1;",
          "Ustalamy początek licznika. Ta linia wykona się tylko raz, przed pętlą."
        ],
        [
          "while ($i <= 3)",
          "Przed każdym obrotem PHP sprawdza, czy $i jest mniejsze lub równe 3. Trójka jeszcze przechodzi."
        ],
        [
          "echo $i . ' ';",
          "Program wypisuje bieżącą wartość i spację. Samo echo nie zwiększa licznika."
        ],
        [
          "$i++;",
          "Dodaje 1, czyli tu działa jak $i = $i + 1. PHP wraca do warunku. Przy 4 zatrzymuje się."
        ]
      ],
      "expected": "1 2 3",
      "prompt": "Co się stanie po usunięciu $i++? Nie uruchamiaj tej wersji, przewidź wynik.",
      "answer": "Warunek zostanie prawdziwy przy każdej próbie i kod będzie wciąż wypisywał 1 aż środowisko go zatrzyma."
    },
    "funkcje-tablice": {
      "title": "Od klucza tablicy do wyniku funkcji",
      "code": "<?php\nfunction dodaj($a, $b) {\n    return $a + $b;\n}\n\n$uczen = ['imie' => 'Jan', 'klasa' => '4A'];\necho dodaj(5, 3) . ' – ' . $uczen['klasa'];\n",
      "rows": [
        [
          "function dodaj($a, $b)",
          "Definiuje funkcję o nazwie dodaj. $a i $b to jej parametry; dostaną wartości przy wywołaniu."
        ],
        [
          "return $a + $b;",
          "Oddaje sumę i kończy funkcję. Nic jeszcze nie wyświetla."
        ],
        [
          "'klasa' => '4A'",
          "Po lewej klucz, po prawej przypisana mu wartość. Strzałka => tworzy parę w tablicy."
        ],
        [
          "dodaj(5, 3) . ' – ' . $uczen['klasa']",
          "Funkcja oddaje 8, a nawiasy kwadratowe wybierają pole klasa, czyli 4A. Echo wypisuje połączony napis."
        ]
      ],
      "expected": "8 – 4A",
      "prompt": "Który fragment zmienić, by wypisało 8 – Jan?",
      "answer": "Zamiast $uczen['klasa'] użyj $uczen['imie']."
    },
    "formularze": {
      "title": "Połącz name w HTML z kluczem w PHP",
      "code": "<!-- plik formularz.html -->\n<form action=\"odbior.php\" method=\"post\">\n    <input name=\"imie\">\n    <button type=\"submit\">Wyślij</button>\n</form>\n",
      "rows": [
        [
          "action=\"odbior.php\"",
          "To adres skryptu, który dostanie dane. Nie jest to nazwa zmiennej w PHP."
        ],
        [
          "method=\"post\"",
          "Formularz wysyła dane w treści żądania. W odbior.php czyta się je z $_POST. Dla GET czyta się z $_GET, a dane pojawiają się w adresie."
        ],
        [
          "name=\"imie\"",
          "Ta nazwa staje się kluczem: $_POST['imie']. Atrybut id nie zastępuje name."
        ],
        [
          "type=\"submit\"",
          "Kliknięcie wysyła formularz. Samo otwarcie odbior.php w przeglądarce nie wysyła wpisanego imienia."
        ]
      ],
      "expected": "Po wpisaniu Ola i wysłaniu, odbior.php otrzyma wartość Ola pod kluczem imie.",
      "prompt": "W HTML zmieniasz name na miasto. Co zmienisz w PHP?",
      "answer": "Odczytaj klucz miasto: $_POST['miasto']. Zanim go użyjesz, sprawdź czy istnieje."
    },
    "walidacja": {
      "title": "Rozłóż filter_input() na trzy argumenty",
      "code": "<?php\n$id = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);\nif ($id === null) {\n    echo 'Brak parametru';\n} elseif ($id === false) {\n    echo 'To nie jest liczba całkowita';\n} else {\n    echo 'Podana liczba: ' . $id;\n}\n",
      "rows": [
        [
          "INPUT_GET",
          "Czytaj z parametrów adresu. Gdy wysyła formularz POST, użyj INPUT_POST."
        ],
        [
          "'kategoria'",
          "To tekst i nazwa szukanego parametru: ?kategoria=2. Nie musi nazywać się tak samo, jak $id, które przechowuje wynik."
        ],
        [
          "FILTER_VALIDATE_INT",
          "Sprawdza liczbę całkowitą. Nie weryfikuje, czy rekord istnieje ani czy np. 0 jest dopuszczalne w zadaniu."
        ],
        [
          "$id === null",
          "Ścisłe porównanie. null oznacza brak parametru (tu bez dodatkowych flag)."
        ],
        [
          "$id === false",
          "Parametr był, ale filtr go odrzucił. Nie używaj tutaj if (!$id), bo 0 też by je spełniło."
        ]
      ],
      "expected": "?kategoria=0 → Podana liczba: 0. Bez parametru → Brak parametru.",
      "prompt": "Co pokaże ?kategoria=abc, a co ?kategoria=2?",
      "answer": "abc: To nie jest liczba całkowita. 2: Podana liczba: 2."
    },
    "polaczenie": {
      "title": "Od importu do pierwszego połączenia",
      "code": "<?php\nmysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);\ntry {\n    $conn = mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03');\n    mysqli_set_charset($conn, 'utf8mb4');\n    echo 'Połączenie działa';\n    mysqli_close($conn);\n} catch (mysqli_sql_exception $blad) {\n    echo 'Nie udało się połączyć';\n}\n",
      "rows": [
        [
          "mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);",
          "Ustalamy sposób zgłaszania błędów: MySQLi rzuci wyjątek, który przechwyci catch. To inny wariant niż sprawdzanie false."
        ],
        [
          "mysqli_connect('localhost', 'root', '', 'sklep_gitbook_inf03')",
          "Cztery wartości: host, użytkownik, hasło, baza. Puste hasło to tylko ustawienie przykładowego lokalnego XAMPP. Nazwa bazy musi odpowiadać tej zaimportowanej."
        ],
        [
          "mysqli_set_charset($conn, 'utf8mb4')",
          "Kodowanie połączenia, m.in. dla polskich znaków. $conn to połączenie, które właśnie otwarto, nie nazwa bazy."
        ],
        [
          "mysqli_close($conn);",
          "Zamyka wykorzystane połączenie. Nie usunie tabel ani danych."
        ],
        [
          "catch (mysqli_sql_exception $blad)",
          "Gdy operacja w try zgłosi ten rodzaj błędu, PHP przejdzie tutaj. Najpierw sprawdź, czy MySQL działa i czy baza ma właściwą nazwę."
        ]
      ],
      "expected": "Poprawna baza: Połączenie działa. Brak bazy lub nieudane połączenie: krótki komunikat.",
      "prompt": "Dlaczego sam działający localhost nie wystarcza do SELECT?",
      "answer": "Apache wykonuje PHP, ale zapytanie wymaga dodatkowo działającego MySQL, poprawnego połączenia i tabeli."
    },
    "select": {
      "title": "Zapytanie to jeszcze nie rekord",
      "code": "<?php\n// $conn to otwarte połączenie z poprzedniego kroku.\n$sql = 'SELECT nazwa, cena FROM produkty ORDER BY id_produktu';\n$wynik = mysqli_query($conn, $sql);\nwhile ($rekord = mysqli_fetch_assoc($wynik)) {\n    echo htmlspecialchars($rekord['nazwa'], ENT_QUOTES, 'UTF-8') . '<br>';\n}\n",
      "rows": [
        [
          "'SELECT nazwa, cena FROM produkty ORDER BY id_produktu'",
          "PHP przechowuje SQL jako napis. SQL wybiera tylko wskazane kolumny. Najpierw uruchom go w phpMyAdmin; kopiuje się wnętrze apostrofów, bez $sql i PHP."
        ],
        [
          "mysqli_query($conn, $sql)",
          "Dopiero tu PHP wysyła zapytanie. Dla SELECT dostaje wynik, z którego może pobierać wiersze."
        ],
        [
          "$rekord = mysqli_fetch_assoc($wynik)",
          "Przypisanie jest tu celowe. Czytamy następny wiersz. Zwykła tablica z wierszem pozwala wejść w pętlę; po końcu wynik jest pusty i pętla się zatrzymuje."
        ],
        [
          "$rekord['nazwa']",
          "Wybiera kolumnę z bieżącego wiersza. Jeśli chciałbyś użyć indeksów od 0, porównaj mysqli_fetch_row()."
        ],
        [
          "htmlspecialchars($rekord['nazwa'], ENT_QUOTES, 'UTF-8')",
          "Zabezpiecza tekst w HTML, a nie zapytanie SQL. <br> to osobny napis: przeglądarka użyje go jako łamania wiersza."
        ]
      ],
      "expected": "Na świeżej bazie widać po jednej nazwie: Klawiatura, Mysz, Podkładka.",
      "prompt": "Gdzie dopisać warunek cena > 50, żeby baza pominęła tanie produkty?",
      "answer": "W SQL: po FROM produkty i przed ORDER BY dodaj WHERE cena > 50. Wypisze się tylko Klawiatura."
    },
    "lista-tabela": {
      "title": "Co jest raz, a co powtarza się w tabeli?",
      "code": "<table>\n    <tr><th>Produkt</th><th>Cena</th></tr>\n    <?php while ($rekord = mysqli_fetch_assoc($wynik)) { ?>\n        <tr>\n            <td><?= htmlspecialchars($rekord['nazwa'], ENT_QUOTES, 'UTF-8') ?></td>\n            <td><?= $rekord['cena'] ?></td>\n        </tr>\n    <?php } ?>\n</table>\n",
      "rows": [
        [
          "<tr><th>Produkt</th><th>Cena</th></tr>",
          "Nagłówki są przed pętlą, więc wyświetlą się jeden raz. th oznacza komórkę nagłówka."
        ],
        [
          "<?php while ($rekord = mysqli_fetch_assoc($wynik)) { ?>",
          "PHP zaczyna pętlę na pobranym wcześniej wyniku. ?> wychodzi do HTML, ale klamra pętli nadal jest otwarta."
        ],
        [
          "<td><?= $rekord['cena'] ?></td>",
          "Skrót <?= to echo. Wyświetla cenę bieżącego produktu w jednej komórce. Tu cena jest kontrolowaną wartością liczbową z kolumny DECIMAL."
        ],
        [
          "<?php } ?>",
          "Wracamy do PHP, by zamknąć pętlę. Nowy tr powstał w środku, więc każdy rekord daje jeden wiersz."
        ]
      ],
      "expected": "Jeden nagłówek i po jednym wierszu na produkt.",
      "prompt": "Gdzie dodać trzeci nagłówek i trzecią wartość?",
      "answer": "Trzeci th obok pozostałych nagłówków, a trzeci td w tr wewnątrz pętli."
    },
    "modyfikacja": {
      "title": "Podziel UPDATE na polecenie, zmianę i warunek",
      "code": "<?php\n// Przykład na otwartym połączeniu $conn, w szkolnej bazie sklepu.\n$sql = \"UPDATE produkty SET cena = 5.50\n        WHERE id_produktu = 900 AND nazwa = 'Produkt próbny'\";\nmysqli_query($conn, $sql);\necho 'Zmieniono: ' . mysqli_affected_rows($conn);\n",
      "rows": [
        [
          "UPDATE produkty",
          "SQL wskazuje tabelę do zmiany. INSERT dodaje wiersz, DELETE usuwa istniejący."
        ],
        [
          "SET cena = 5.50",
          "Określa nową cenę. To SQL, nie przypisanie do zmiennej PHP."
        ],
        [
          "WHERE id_produktu = 900 AND nazwa = 'Produkt próbny'",
          "Do zmiany musi pasować zarówno identyfikator, jak i nazwa. Zewnętrzny napis PHP ma podwójne cudzysłowy, a tekst wewnątrz SQL apostrofy."
        ],
        [
          "mysqli_affected_rows($conn)",
          "Po udanym poleceniu podaje liczbę zmienionych wierszy. Może zwrócić zero, gdy rekord nie pasuje albo cena już była taka sama."
        ]
      ],
      "expected": "W warsztatowej bazie zmienia się wyłącznie rekord próbny, jeśli istnieje i cena była inna.",
      "prompt": "Czy 0 po UPDATE zawsze świadczy o błędzie?",
      "answer": "Nie. Sprawdź najpierw SELECT z takim samym WHERE, a potem dotychczasową wartość ceny."
    },
    "require": {
      "title": "Dwa pliki widziane jak jeden program",
      "code": "<?php\nrequire __DIR__ . '/polaczenie_include.php';\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\n",
      "rows": [
        [
          "__DIR__",
          "To folder aktualnego pliku PHP, nie adres w pasku przeglądarki."
        ],
        [
          "require __DIR__ . '/polaczenie_include.php';",
          "Kropka tworzy ścieżkę do pliku obok. require uruchamia jego zawartość; jeśli go nie ma, skrypt nie przejdzie dalej."
        ],
        [
          "mysqli_query($db",
          "Zmienna $db powstała w dołączonym pliku. Tu wykorzystujemy ją jak zwykle, bez ponownego łączenia."
        ],
        [
          "$wiersz['liczba']",
          "AS liczba nadaje kolumnie z COUNT nazwę, pod którą odczytamy ją z tablicy. Pełne przykłady pokazują też wersję bez require."
        ]
      ],
      "expected": "Jedna liczba, wynik COUNT dla szkolnej bazy warsztatów.",
      "prompt": "Kiedy nie potrzebujesz require na egzaminie?",
      "answer": "Gdy połączenie tworzysz w tym samym skrypcie i polecenie nie wymaga osobnego pliku."
    },
    "szczegoly": {
      "title": "Przeczytaj link i obraz po kawałku",
      "code": "<a href=\"aktor.php?id=<?= $id ?>\">\n    <img src=\"<?= $adresZdjecia ?>\" alt=\"\">\n</a>\n",
      "rows": [
        [
          "href=\"aktor.php?id=",
          "Adres docelowy po kliknięciu. ? rozpoczyna parametry, id jest nazwą klucza, a za = wpiszemy wartość."
        ],
        [
          "<?= $id ?>",
          "Wstawia liczbę odczytaną z kolumny id_aktora. W HTML po wykonaniu PHP zostanie np. href=\"aktor.php?id=1\"."
        ],
        [
          "src=\"<?= $adresZdjecia ?>\"",
          "To drugi adres: skąd przeglądarka ma pobrać obraz. W przykładowym rekordzie plik_awatara to lena.svg, a PHP dodaje folder obrazy/."
        ],
        [
          "alt=\"\"",
          "W tym przykładzie obrazy są też podpisane nazwą aktora w pełnym pliku. Nie używaj pustego alt zamiast użytecznego opisu, gdy sam obraz przekazuje istotną informację."
        ]
      ],
      "expected": "Kliknięcie otwiera aktor.php?id=1; obraz pobiera się niezależnie z obrazy/lena.svg.",
      "prompt": "Co sprawdzisz, jeśli kliknięcie działa, a zdjęcie się nie pokazuje?",
      "answer": "Porównaj wartość src z folderem i nazwą pliku. Otwórz sam adres obrazu; zapytanie o aktora mogło zadziałać poprawnie."
    },
    "ciasteczka": {
      "title": "Dlaczego odświeżenie ma znaczenie?",
      "code": "<?php\n$licznik = (int) ($_COOKIE['inf03_licznik'] ?? 0);\n$licznik++;\nsetcookie('inf03_licznik', (string) $licznik, time() + 3600);\necho $licznik;\n",
      "rows": [
        [
          "$_COOKIE['inf03_licznik'] ?? 0",
          "Weź wartość przysłaną przez przeglądarkę. Jeśli jej nie ma albo jest null, użyj zera."
        ],
        [
          "(int)",
          "Zamienia odczytaną wartość na liczbę całkowitą. $licznik++ doda do niej 1."
        ],
        [
          "setcookie('inf03_licznik', (string) $licznik, time() + 3600)",
          "Nazwa, wartość zapisana jako tekst i czas wygaśnięcia (godzina od teraz). To nagłówek odpowiedzi, należy wysłać go przed treścią."
        ],
        [
          "echo $licznik;",
          "Na tej stronie wypisujemy nową zmienną. Nowa wartość w $_COOKIE będzie dostępna po kolejnym żądaniu przeglądarki."
        ]
      ],
      "expected": "W nowym oknie prywatnym: 1. Po odświeżeniu: 2.",
      "prompt": "Czy po setcookie() trzeba od razu ponownie odczytać $_COOKIE, żeby pokazać bieżący wynik?",
      "answer": "Nie. Użyj $licznik. Plik cookie zostanie odesłany przy następnym żądaniu."
    },
    "sesje": {
      "title": "Licznik zostaje po stronie serwera",
      "code": "<?php\nsession_start();\nif (isset($_GET['zeruj'])) {\n    unset($_SESSION['inf03_licznik']);\n}\n$licznik = ($_SESSION['inf03_licznik'] ?? 0) + 1;\n$_SESSION['inf03_licznik'] = $licznik;\necho $licznik;\n",
      "rows": [
        [
          "session_start();",
          "Otwiera lub wznawia sesję. Umieszczaj przed echo i HTML, żeby PHP mogło obsłużyć nagłówki sesji."
        ],
        [
          "isset($_GET['zeruj'])",
          "Sprawdza, czy adres zawiera parametr zeruj. To nie jest licznik, tylko sygnał do wyzerowania."
        ],
        [
          "unset($_SESSION['inf03_licznik']);",
          "Usuwa tylko wskazany klucz sesji. Nie usuwa innych danych sesji."
        ],
        [
          "($_SESSION['inf03_licznik'] ?? 0) + 1",
          "Weź zapis lub zero, dodaj jeden i zapisz ponownie. Dzięki temu następne żądanie odczyta wynik przez $_SESSION."
        ]
      ],
      "expected": "Pierwsze wejście: 1. Odświeżenie: 2. Wejście z ?zeruj=1: znów 1.",
      "prompt": "Dlaczego sama zmienna $licznik nie wystarczy do pamiętania między stronami?",
      "answer": "Każde żądanie uruchamia skrypt od nowa. Pamięta dopiero zapis w $_SESSION."
    }
  },
  "quotes": [
    [
      "Apostrofy: napis bez podstawiania",
      "echo 'Mam na imię $imie';",
      "Mam na imię $imie",
      "PHP traktuje znaki $imie jako część napisu. To nie błąd składni."
    ],
    [
      "Cudzysłowy: podstawienie wartości",
      "echo \"Mam na imię $imie\";",
      "Mam na imię Anna",
      "PHP rozpoznaje zmienną w środku napisu i wstawia jej wartość. To jest podstawianie zmiennej, czyli interpolacja."
    ],
    [
      "Kropka: połącz osobne części",
      "echo 'Mam na imię ' . $imie;",
      "Mam na imię Anna",
      "Tekst kończy się przed kropką, więc $imie jest poza apostrofami. Zwróć uwagę na spację jeszcze przed ostatnim apostrofem."
    ],
    [
      "Klamry: gdzie kończy się nazwa?",
      "echo \"Plik: {$imie}_1.jpg\";",
      "Plik: Anna_1.jpg",
      "Klamry mówią, że zmienna to tylko $imie. Bez klamer PHP szukałby zmiennej $imie_1."
    ],
    [
      "Apostrof w apostrofach",
      "echo 'O\\'Connor';",
      "O'Connor",
      "Ukośnik odwrotny przed apostrofem mówi: to znak w tekście, nie koniec napisu. Możesz też wybrać na zewnątrz podwójny cudzysłów."
    ],
    [
      "Cudzysłów w HTML wewnątrz PHP",
      "echo '<a href=\"aktor.php\">Aktorzy</a>';",
      "Klikalny napis Aktorzy",
      "Zewnętrzne apostrofy należą do PHP. Podwójne cudzysłowy wewnątrz obejmują adres href w HTML."
    ],
    [
      "Nowy wiersz w kodzie a w przeglądarce",
      "echo \"A\\nB\";",
      "W źródle A i B są w osobnych liniach. W zwykłym HTML nie są łamane na ekranie.",
      "Podwójne cudzysłowy interpretują \\n jako znak nowej linii. W apostrofach '\\n' jest dosłownym napisem. Aby złamać wiersz na stronie, użyj <br> albo elementu blokowego."
    ]
  ],
  "source": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-1-wprowadzenie-do-php/bonus-cudzyslowy-w-php"
};
