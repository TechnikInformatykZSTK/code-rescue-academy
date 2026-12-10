/* Each row: run the existing file, change one thing, check the result, get unstuck. */
globalThis.PhpFirstSteps = {
    1: [
        'Włącz Apache w XAMPP. Pobierz start.php z edytora. Zapisz go w C:\\xampp\\htdocs\\php-inf03 i otwórz localhost/php-inf03/start.php.',
        'Zostaw echo i średnik. Zmień tylko napis między apostrofami na Witaj w pracowni. Pobierz aktualny plik, zastąp poprzedni i odśwież stronę.',
        'Najpierw widzisz „Pracownia działa”. Po zmianie: „Witaj w pracowni”.',
        'Widzisz kod albo adres zaczyna się od file:/// ? Otwórz plik przez localhost, nie przez dwuklik. Sprawdź też, czy plik nie nazywa się start.php.txt.'
    ],
    2: [
        'Uruchom obliczenia.php bez zmian. Znajdź w kodzie $sztuki = 3;.',
        'Zmień 3 na 4. Nie ruszaj dalszego liczenia ani formatowania kwoty.',
        'Cena rośnie z 37,50 zł do 50,00 zł.',
        'Brak zmiany? Sprawdź, czy podmieniłaś/podmieniłeś plik w htdocs. W kodzie cenę nadal zapisujesz z kropką: 12.50.'
    ],
    3: [
        'Uruchom miejsca.php. Przeczytaj komunikat, zanim zmienisz kod.',
        'Przy $liczbaMiejsc zmień 2 na 0.',
        'Zamiast „Ostatnie miejsca” pojawi się „Brak miejsc”.',
        'Zmień wartość w pierwszej linii ze zmienną, nie liczbę w warunku if.'
    ],
    4: [
        'Uruchom stanowiska.php. Policz pozycje na liście.',
        'W nagłówku pętli znajdź $numer <= 3 i zmień tylko 3 na 4.',
        'Na liście pojawi się dodatkowe „Stanowisko 4”.',
        'Po zmianie nadal musi zostać <=. To warunek, który mówi, kiedy pętla ma się skończyć.'
    ],
    5: [
        'Uruchom zestawy.php. Znajdź w kodzie wiersz z nazwą Robot.',
        'Zmień przypisaną do Robota liczbę miejsc z 12 na 8. Pętli foreach nie zmieniaj.',
        'Pierwsza pozycja to „Robot — 8”. Druk 3D nadal ma 10 miejsc.',
        'Liczbę zmieniasz w danych u góry. Kod poniżej tylko pobiera i pokazuje zapisane wartości.'
    ],
    6: [
        'Uruchom funkcje.php. Na dole odszukaj koszt(7.5, 4).',
        'Zmień 4 na 2 w wywołaniu funkcji. Nie zmieniaj tego, co jest między klamrami funkcji.',
        'Wynik zmieni się z 30,00 zł na 15,00 zł.',
        '7.5 to cena, a druga liczba to liczba sztuk. Po zmianie funkcja nadal wykonuje to samo mnożenie.'
    ],
    7: [
        'Uruchom pracownia.php. Porównaj nagłówek strony z wartością $nazwa u góry pliku.',
        'Zmień tylko Pracownia robotyki na Pracownia elektroniki, między apostrofami.',
        'Zmieni się nagłówek. Liczba miejsc pozostanie 12.',
        'Nie musisz zmieniać znacznika h1. PHP wypisuje w nim to, co zapiszesz w $nazwa.'
    ],
    8: [
        'Uruchom szukaj.php bez zmian. W formularzu wpisz robot i kliknij Szukaj.',
        'Ponownie wyślij formularz, tym razem z napisem druk. Nie musisz jeszcze zmieniać kodu.',
        'W akapicie widać „Szukasz: druk”, a w adresie po znaku ? pojawia się q=druk.',
        'Szukaj w adresie strony z plikiem szukaj.php, nie w adresie samego kursu.'
    ],
    9: [
        'Uruchom zgloszenie.php. Przed wysłaniem formularza pod polem nie ma potwierdzenia.',
        'Wpisz 4ip i kliknij Wyślij.',
        'Pojawi się „Zgłoszona grupa: 4ip”. Wartość nie pojawi się w adresie.',
        'To ćwiczenie nie zapisuje nic do bazy. Na razie uczysz się odebrać dane z formularza i pokazać komunikat.'
    ],
    10: [
        'Uruchom walidacja.php. Wpisz 3 i kliknij Sprawdź.',
        'Wpisz 6 i ponownie kliknij Sprawdź. Kodu nie zmieniaj.',
        'Dla 3 zobaczysz „Zgłoszone miejsca: 3”. Dla 6 zobaczysz prośbę o liczbę od 1 do 5.',
        'Najpierw sprawdź, czy dwa przypadki zachowują się inaczej. Zmiana zakresu to następny krok.'
    ],
    11: [
        'W XAMPP uruchom Apache i MySQL. Z paczki przykładów wybierz pracownia_php.sql i zaimportuj w phpMyAdmin do bazy pracownia_php.',
        'Pobierz sprawdz_baze.php i otwórz go przez localhost. Na pierwszą próbę nie zmieniaj parametrów.',
        'Zobaczysz „Połączenie działa”. Na razie niczego nie wyszukujesz w tabelach.',
        'Jeśli widzisz Unknown database, sprawdź nazwę pracownia_php i import w phpMyAdmin. Jeśli widzisz Access denied, sprawdź dane konta używanego na tym komputerze.'
    ],
    12: [
        'Po lekcji 11 uruchom gotowy plik tabela_warsztatow.php. W pierwszej kolumnie są tytuły, w drugiej liczby miejsc.',
        'W zapytaniu znajdź ORDER BY miejsca DESC i zmień tylko DESC na ASC.',
        'Tabela nadal ma trzy warsztaty, ale zaczyna się od 8 miejsc zamiast 12.',
        'Jeśli tabela jest pusta lub widać błąd bazy, wróć do sprawdz_baze.php. Najpierw potwierdź połączenie, potem sprawdź SELECT.'
    ],
    13: [
        'Po przygotowaniu bazy otwórz kategorie_warsztatow.php. Wybierz Robotykę i kliknij Pokaż.',
        'Zmień na Projektowanie i kliknij Pokaż ponownie. Nie zmieniaj kodu.',
        'Wynik zmienia się razem z kategorią. Dla Projektowania widać „Modelowanie 3D”.',
        'Sprawdź, czy zmieniła się liczba po kategoria= w adresie. To tę wartość odbiera PHP.'
    ],
    14: [
        'Uruchom zapis_zgloszenia.php na ćwiczeniowej bazie pracownia_php. Wpisz grupę 4ip.',
        'Kliknij Zapisz na Modelowanie 3D jeden raz. Potem otwórz w phpMyAdmin tabelę zgloszenia.',
        'Strona pokazuje „Zapisano grupę”. W tabeli jest rekord z grupą 4ip i liczbą miejsc 1.',
        'Po wysłaniu nie odświeżaj formularza z ponowną wysyłką. Wynik sprawdzaj w phpMyAdmin.'
    ],
    15: [
        'Otwórz diagnoza.php. Zobacz, jak nazywa się pole formularza w atrybucie name.',
        'Porównaj tę nazwę z kluczem w $_POST. Zmień tylko klucz na tę samą nazwę, która jest w formularzu.',
        'Po wysłaniu 4ip komunikat zawiera „Zgłoszona grupa: 4ip”.',
        'Dwa miejsca muszą używać identycznego napisu: name="grupa" oraz $_POST[\'grupa\'].'
    ],
    16: [
        'Wybierz w edytorze plik index.php i obejrzyj makietę. W pełnym poleceniu poniżej znajdź listę wszystkich plików.',
        'Na pierwszą próbę zrób tylko połączenie z bazą wypozyczalnia_php i pierwsze zapytanie SQL w phpMyAdmin. Wzoruj się na lekcji 11.',
        'Umiesz otworzyć tabelę sprzętu i wykonać pierwsze zapytanie bez błędu. Formularz i reszta arkusza mogą poczekać.',
        'Nie musisz zrobić całego arkusza naraz. Jeśli połączenie nie działa, nie dopisuj jeszcze formularza.'
    ]
};
