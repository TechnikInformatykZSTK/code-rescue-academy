'use strict';

globalThis.PhpLabFlow = (() => {
    const checks = {
        'pierwszy-skrypt': [
            ['Widzę kod PHP albo otwiera się plik z dysku','Nie klikaj pliku dwa razy. Użyj podanego adresu HTTP w przeglądarce i sprawdź, czy Apache działa.'],
            ['Po odświeżeniu widzę poprzedni napis','Sprawdź, czy podmieniony plik jest w htdocs. Jeżeli pobrano np. 01-start (1).php, zastąp oryginał pod jego właściwą nazwą.']
        ],
        formularze: [
            ['Skrypt pisze, żeby najpierw otworzyć formularz','Zacznij od formularz.html. Odbior.php działa jako odpowiedź na wysłanie formularza, nie jako strona startowa.'],
            ['Pole jest w HTML, ale PHP go nie widzi','Sprawdź method i name. Przy POST i name="imie" szukasz klucza imie w $_POST, nie w $_GET.']
        ],
        walidacja: [
            ['Po otwarciu widzę „Nie podano kategorii”','To prawidłowe bez parametru. Dopisz ?kategoria=2 do adresu. Spróbuj też ?kategoria=0 i ?kategoria=abc.']
        ],
        polaczenie: [
            ['Strona działa, ale nie ma połączenia','Sprawdź, czy w XAMPP działa także MySQL, czy baza powstała po imporcie i czy nazwa w mysqli_connect() jest identyczna.'],
            ['Nie wiem, czy błąd jest w SQL','Najpierw potwierdź połączenie. Potem uruchom samo SELECT w phpMyAdmin. Brak wierszy przy poprawnym SELECT to nie błąd połączenia.']
        ],
        select: [
            ['Nie ma wyników, chociaż połączenie działa','Wklej samo SELECT do zakładki SQL w phpMyAdmin. Jeśli widzisz zero wierszy, sprawdź warunek WHERE.'],
            ['Jest błąd „Undefined array key”','Porównaj klucz w $rekord z nazwą lub aliasem kolumny w SELECT. Rekord z fetch_row ma indeksy liczbowe, nie klucze tekstowe.']
        ],
        'lista-tabela': [
            ['Nagłówek powtarza się przy każdym produkcie','Umieść nagłówek z th przed pętlą. Do środka pętli przenieś tylko wiersz z danymi.']
        ],
        modyfikacja: [
            ['UPDATE pokazuje „Zmieniono: 0”','Najpierw sprawdź WHERE w osobnym SELECT. Jeśli rekord pasuje, nowa cena może być taka sama jak poprzednia. Ćwicz wyłącznie na bazie z paczki.']
        ],
        require: [
            ['Pliku połączenia nie można otworzyć','Pobierz trzy pliki PHP z listy edytora. Umieść je razem. __DIR__ oznacza folder bieżącego pliku, a nie adres URL.']
        ],
        szczegoly: [
            ['Zdjęcie nie działa, ale link otwiera aktora','Sprawdź src i nazwę pliku z kolumny plik_awatara. Folder obrazy ma być obok index.php i aktor.php.'],
            ['Otworzyłem aktor.php i widzę błąd identyfikatora','Zacznij od listy index.php i kliknij zdjęcie. Możesz też dopisać ?id=1. Bez id skrypt słusznie odmawia pokazania szczegółów.'],
            ['Dla ?id=99 nie ma aktora','To poprawny wynik próby: 99 jest liczbą, ale w przykładowej bazie nie ma takiego rekordu.']
        ],
        ciasteczka: [
            ['Licznik zaczyna od liczby większej niż 1','Przeglądarka zachowała ciasteczko z poprzedniej próby. Zamknij wszystkie prywatne okna i uruchom przykład w nowym oknie prywatnym.']
        ],
        sesje: [
            ['Licznik nie zapamiętuje wartości','Na początku pliku sprawdź session_start(). Ma być przed wysyłaniem tekstu lub HTML. Odśwież ten sam adres w tej samej przeglądarce.']
        ]
    };
    const common = ['Otwiera się 404 albo przeglądarka nie łączy się z localhost','Przy 404 porównaj folder i rozszerzenie pliku. Gdy przeglądarka nie może się połączyć, uruchom Apache w XAMPP. Jeśli pracownia zmieniła port, wpisz go po localhost.'];

    function plan(unit, source) {
        const base = unit === 'require' ? 'php-require' : 'gitbook-php';
        const files = Object.fromEntries(source.files.map(path => [path.split('/').pop(), base + '/' + path]));
        const entry = files[source.files[0].split('/').pop()];
        return {
            base, files, entry,
            importSQL: unit === 'require' ? 'pracownia_php.sql' : source.sql,
            archive: unit === 'require' ? 'Pliki_ucznia_PHP_INF03.zip' : unit === 'walidacja' ? null : 'Cwiczenia_PHP_GitBook_INF03.zip',
            // These files have a separate entry point; direct opening is not the first step.
            entryOnly: unit === 'formularze' ? ['odbior.php'] : unit === 'require' ? ['polaczenie_include.php'] : unit === 'szczegoly' ? ['aktor.php'] : [],
            checks: [...(checks[unit] || []), common]
        };
    }

    const localURL = path => 'http://localhost/' + path.split('/').map(encodeURIComponent).join('/');
    const windowsPath = path => 'C:\\xampp\\htdocs\\' + path.replaceAll('/', '\\');
    return {plan, localURL, windowsPath};
})();
