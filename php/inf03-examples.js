globalThis.PhpInfExamples = {
  "pierwszy-skrypt": [
    {
      "title": "Pełne otwarcie PHP i echo",
      "summary": "Użyj <?php, gdy piszesz instrukcje, np. zmienne, warunki, pętle i zapytania. W środku HTML pełny zapis echo też jest poprawny.",
      "filename": "zwykle_echo.php",
      "result": "Nagłówek „Szkolne kino” oraz „Bilet kosztuje 12 zł.”"
    },
    {
      "title": "Skrót <?= … ?> w HTML",
      "summary": "Najwygodniejszy tam, gdzie w gotowym HTML wstawiasz jedną wartość: do nagłówka, komórki tabeli lub atrybutu. To skrót echo, nie zamiennik bloku <?php z logiką.",
      "filename": "skrocone_echo.php",
      "result": "Ta sama treść i ten sam układ co w pełnym zapisie."
    }
  ],
  "szczegoly": [
    {
      "title": "1. Zobacz, co zwróciło SELECT",
      "summary": "Uruchom sam odczyt. Klucze w tablicy są nazwami kolumn. Wynik plik_awatara to nazwa pliku, nie gotowy obraz.",
      "filename": "11-kino/00-rekord.php",
      "result": "Wiersz aktorki Leny Lis ma id_aktora = 1 i plik_awatara = lena.svg."
    },
    {
      "title": "2. Narysuj listę i klikalny obraz",
      "summary": "Jeden obrót while pobiera jednego aktora. Z tego samego wiersza id_aktora trafia do href, plik_awatara do src, a imię i nazwisko do podpisu.",
      "filename": "11-kino/index.php",
      "result": "Dwa obrazy: Lena Lis i Adam Wilk. Po kliknięciu Leny w adresie zobaczysz aktor.php?id=1."
    },
    {
      "title": "3. Odbierz id i pokaż szczegóły",
      "summary": "Po poprawnym id pierwszy SELECT zwraca jednego aktora (fetch_assoc), drugi zwraca filmy (fetch_all + foreach). To dwa niezależne wyniki: nazwa pliku zdjęcia nie pochodzi z tabeli filmów.",
      "filename": "11-kino/aktor.php",
      "result": "id=1: Lena Lis, jej obraz i „Ciche jezioro”. id=2: Adam Wilk i „Droga do domu”. id=abc: zły parametr; id=99: poprawna liczba, ale nie ma rekordu."
    }
  ],
  "polaczenie": [
    {
      "title": "Najprostsze połączenie",
      "summary": "Połączenie z lokalnym XAMPP, kodowanie i zamknięcie. root bez hasła dotyczy tylko tej lokalnej bazy ćwiczeniowej.",
      "filename": "06-polaczenia/01-polaczenie-podstawy.php",
      "result": "Połączenie działa."
    },
    {
      "title": "Wariant z kontrolą false",
      "summary": "Ustaw MYSQLI_REPORT_OFF, a następnie oddzielnie sprawdź połączenie, kodowanie i wynik SELECT. display_errors = 0 nie wypisuje ostrzeżeń na stronie. Szczegóły zapisujemy osobno do logu przez error_log().",
      "filename": "06-polaczenia/02-kontrola-false.php",
      "result": "Po poprawnym połączeniu otrzymasz nazwy produktów. Pusty, poprawny wynik ma własny komunikat."
    },
    {
      "title": "Wariant z try, catch i finally",
      "summary": "W trybie wyjątków PHP 8.1+ przejdzie do właściwego catch zamiast zwracać false. finally zamyka wcześniej otwarte połączenie po odczycie lub błędzie zapytania.",
      "filename": "06-polaczenia/03-kontrola-wyjatkow.php",
      "result": "Nazwy produktów, osobny komunikat o pustej tabeli albo czytelny komunikat o błędzie."
    },
    {
      "title": "Próba: błędna nazwa bazy",
      "summary": "Celowo podano nazwę nieistniejącej bazy. SQL nie zostanie wykonany. Po próbie przywróć właściwą nazwę bazy.",
      "filename": "06-polaczenia/04-proba-blad-polaczenia.php",
      "result": "Nie udało się połączyć z bazą."
    },
    {
      "title": "Próba: błąd zapytania",
      "summary": "Dane połączenia są poprawne. SQL próbuje odczytać umyślnie nieistniejącą kolumnę. Nie modyfikuje tabeli.",
      "filename": "06-polaczenia/05-proba-blad-zapytania.php",
      "result": "Nie udało się wykonać zapytania."
    },
    {
      "title": "Próba: poprawny SELECT bez wierszy",
      "summary": "Warunek WHERE 1 = 0 umyślnie niczego nie wybiera. Wynik nie jest false i połączenie nie jest uszkodzone.",
      "filename": "06-polaczenia/06-proba-pusty-wynik.php",
      "result": "Nie ma produktów."
    },
    {
      "title": "Osobny wybór bazy: mysqli_select_db()",
      "summary": "Wariant z osobnym wyborem bazy. Najpierw połącz się z serwerem, potem wybierz bazę. W głównej ścieżce wystarcza czwarty argument mysqli_connect().",
      "filename": "06-polaczenia/07-wybor-bazy.php",
      "result": "Wybrano bazę sklepu."
    },
    {
      "title": "Dla chętnych: mysqli_init() i mysqli_real_connect()",
      "summary": "Dwuetapowe połączenie proceduralne pozwala ustawić opcje przed nawiązaniem połączenia. Nie zastępuj nim prostej wersji na egzaminie bez potrzeby. new mysqli i PDO to inne podejścia, poza tą ścieżką.",
      "filename": "06-polaczenia/08-opcje-przed-polaczeniem.php",
      "result": "Połączenie działa; przed połączeniem ustawiono limit oczekiwania 3 s."
    }
  ],
  "select": [
    {
      "title": "mysqli_fetch_assoc(): po nazwie kolumny",
      "summary": "Pobieraj kolejne wiersze z kluczami takimi jak nazwa i cena. To najczytelniejszy wariant głównej ścieżki.",
      "filename": "07-odczyt/01-fetch-assoc.php",
      "result": "Każdy produkt pojawia się w osobnym wierszu: nazwa – cena zł."
    },
    {
      "title": "mysqli_fetch_row(): po numerze kolumny",
      "summary": "Indeksy są liczone od zera i zależą od kolejności w SELECT: 0 to ID, 1 nazwa, 2 cena.",
      "filename": "07-odczyt/02-fetch-row.php",
      "result": "Ta sama lista co dla mysqli_fetch_assoc()."
    },
    {
      "title": "mysqli_fetch_array(): MYSQLI_ASSOC",
      "summary": "W tym trybie tablica ma tylko klucze z nazwami kolumn. Wynik odpowiada mysqli_fetch_assoc().",
      "filename": "07-odczyt/03-fetch-array-assoc.php",
      "result": "Ta sama lista co w dwóch poprzednich przykładach; użyj klucza nazwa."
    },
    {
      "title": "mysqli_fetch_array(): MYSQLI_NUM",
      "summary": "W tym trybie dostępne są tylko indeksy liczbowe. Wynik odpowiada mysqli_fetch_row().",
      "filename": "07-odczyt/04-fetch-array-num.php",
      "result": "Ta sama lista; nazwę odczytasz z indeksu 1."
    },
    {
      "title": "mysqli_fetch_array(): MYSQLI_BOTH",
      "summary": "Domyślny tryb: ten sam wiersz udostępnia zarówno nazwę kolumny, jak i indeks. Sposoby można porównać, ale w codziennym kodzie wybierz jeden.",
      "filename": "07-odczyt/05-fetch-array-both.php",
      "result": "Przy każdym produkcie zobaczysz tę samą nazwę po obu stronach =."
    },
    {
      "title": "mysqli_fetch_all(): tablica wszystkich pozostałych wierszy",
      "summary": "Korzystaj przy niewielkich danych. MYSQLI_ASSOC daje klucze tekstowe; domyślnie działa MYSQLI_NUM, można też użyć MYSQLI_BOTH. foreach przechodzi po gotowej tablicy.",
      "filename": "07-odczyt/06-fetch-all.php",
      "result": "Ta sama lista produktów; w przypadku pustego wyniku powstaje pusta tablica, nie false."
    },
    {
      "title": "mysqli_fetch_column(): pojedyncza wartość",
      "summary": "Dostępna od PHP 8.1. Drugi argument to indeks kolumny (od zera). Każde wywołanie czyta następną pozycję wyniku. Ścisłe sprawdzenie === false nie pomyli liczbowego zera z końcem.",
      "filename": "07-odczyt/07-fetch-column.php",
      "result": "Zobaczysz wyłącznie nazwy produktów, bez cen."
    },
    {
      "title": "mysqli_fetch_object(): obiekt, nie tablica",
      "summary": "Porównanie dla chętnych. Wynik odczytasz przez ->nazwa. Sama funkcja mysqli_fetch_object() jest wywołana proceduralnie.",
      "filename": "07-odczyt/08-fetch-object.php",
      "result": "Ta sama lista, ale w kodzie wiersz jest obiektem i używamy operatora ->."
    },
    {
      "title": "Długości i metadane to nie kolejne rekordy",
      "summary": "mysqli_fetch_lengths() działa po odczycie wiersza i podaje długości w bajtach. mysqli_fetch_field(), mysqli_fetch_field_direct() i mysqli_fetch_fields() zwracają opisy kolumn. mysqli_num_fields() zlicza kolumny.",
      "filename": "07-odczyt/09-meta-wyniku.php",
      "result": "Trzy kolumny: id_produktu, nazwa, cena. Długości wartości zależą od pierwszego wiersza i kodowania."
    },
    {
      "title": "Wskaźnik wyniku: jedno pobranie, potem reszta",
      "summary": "Odczyt pojedynczego wiersza przesuwa pozycję wyniku. mysqli_fetch_all() nie wraca na początek; pobiera tylko jeszcze nieodczytane wiersze.",
      "filename": "07-odczyt/10-kolejnosc-odczytu.php",
      "result": "Pierwszy produkt pojawia się raz, a po nim pozostałe."
    },
    {
      "title": "Od SELECT do tabeli HTML: fetch_all i foreach",
      "summary": "Pełny przykład łączy pobranie rekordów, etykiety kolumn HTML i krótkie echo. Blok <?php wykonuje zapytanie i pętlę, a <?= wstawia jedną wartość do komórki. htmlspecialchars() chroni wyświetlany tekst produktu.",
      "filename": "07-odczyt/11-fetch-all-tabela.php",
      "result": "Trzy wiersze w tabeli: Klawiatura 99,99 zł, Mysz 49,99 zł, Podkładka 12,50 zł."
    }
  ]
};
