globalThis.PhpExtraQuiz = {
    'pierwszy-skrypt': [
        ['Po zmianie pliku strona nadal ma stary napis. Co najpierw sprawdzić?', ['Czy zapisano właściwy plik w edytorze i odświeżono jego adres','Czy zmieniono nazwę bazy w phpMyAdmin','Czy przeglądarka przechowuje pliki PHP w htdocs'], 0, 'Zapis pliku i odświeżenie wywołują wykonanie aktualnej wersji skryptu.'],
        ['Co znajdziesz w źródle strony po wykonaniu <?php echo "Start"; ?> przez Apache?', ['Kod PHP z instrukcją echo','Tekst Start','Adres folderu Apache'], 1, 'Apache wysyła do przeglądarki odpowiedź, a nie treść pliku PHP.'],
        ['Który zapis wstawia wartość $nazwa do nagłówka i jest skrótem od echo?', ['<h1><?php $nazwa; ?></h1>','<h1>$nazwa</h1>','<h1><?= $nazwa ?></h1>'], 2, '<?= ... ?> wypisuje wartość. Ten zapis jest przykładem dla stałej nazwy z kodu; dane z formularza lub bazy wyświetlaj po zakodowaniu dla HTML.'],
        ['Masz plik C:/xampp/htdocs/klasa/start.php. Który fragment adresu wskazuje ten plik po localhost?', ['/htdocs/klasa/start.php','/klasa/start.php','/xampp/start.php'], 1, 'W standardowym XAMPP htdocs jest początkiem ścieżki serwera i nie wpisujesz go w adresie.']
    ],
    'zmienne': [
        ['Jaki typ ma wartość w przypisaniu $cena = 7.5;?', ['int','float','string'], 1, 'Literał liczbowy z częścią ułamkową ma typ float.'],
        ['Po $sztuki = 4; wykonujesz $sztuki = $sztuki + 2;. Co zawiera zmienna?', ['2','42','6'], 2, 'Najpierw obliczana jest prawa strona, potem liczba 6 zastępuje wcześniejszą wartość.'],
        ['Co wyświetli echo (10 - 2) * 3;?', ['24','4','8'], 0, 'Nawias wymusza odjęcie przed mnożeniem, zatem 8 razy 3 daje 24.'],
        ['Który zapis tworzy zmienną zawierającą tekst Lublin?', ["miasto = 'Lublin';","$miasto = 'Lublin';","echo 'Lublin';"], 1, 'Nazwa zmiennej zaczyna się od $, a znak = przypisuje jej wartość.']
    ],
    'warunki': [
        ['Aby wyświetlić komunikat tylko dla liczb od 1 do 5 włącznie, wybierasz:', ['$n >= 1 || $n <= 5', '$n > 1 && $n < 5', '$n >= 1 && $n <= 5'], 2, 'Obie granice muszą być spełnione jednocześnie, więc potrzebne jest && i porównania włączające końce.'],
        ['Jaki wynik ma porównanie 3 === "3"?', ['false','true','null'], 0, 'Lewa strona jest liczbą, prawa tekstem. Operator === wymaga też zgodności typów.'],
        ['Kiedy wykona się blok else na końcu konstrukcji if…elseif…else?', ['Po każdym wykonaniu if','Gdy wcześniejsze warunki nie są spełnione','Tylko gdy pierwszy warunek jest prawdziwy'], 1, 'Else to rozwiązanie domyślne, gdy żaden wcześniejszy warunek nie pasuje.'],
        ['Który warunek sprawdza, czy stan magazynu jest równy dokładnie zeru jako liczba całkowita?', ['$stan = 0','$stan > 0','$stan === 0'], 2, 'Operator === porównuje i wartość, i typ; znak = zmieniłby zawartość zmiennej.']
    ],
    'petle': [
        ['Ile razy wykona się blok for ($i = 1; $i <= 3; $i++)?', ['Trzy','Dwa','Cztery'], 0, 'Kolejne wartości licznika w bloku to 1, 2 i 3.'],
        ['Co zrobi while ($i < 3), gdy $i na początku wynosi 5?', ['Wykona blok raz','Nie wykona bloku','Wykona blok pięć razy'], 1, 'while sprawdza warunek przed pierwszym wejściem.'],
        ['Który zapis w foreach udostępnia także klucz elementu?', ['foreach ($dane as $wartosc)','foreach ($dane as $wartosc++)','foreach ($dane as $klucz => $wartosc)'], 2, 'Zapis z => rozdziela klucz od wartości w każdej iteracji.'],
        ['Co najczęściej sprawdzić, gdy licznik pętli while ($i < 5) nigdy nie dochodzi do 5?', ['Czy w bloku zwiększasz $i','Czy warunek zapisano po nawiasie zamykającym','Czy po każdym obrocie otwierasz <?php'], 0, 'Licznik musi się zmieniać, aby warunek w końcu stał się fałszywy.']
    ],
    'funkcje-tablice': [
        ['Jak pobierzesz pierwszy element tablicy $kolory = ["niebieski", "zielony"];?', ['$kolory[1]','$kolory[0]','$kolory["pierwszy"]'], 1, 'Jeśli nie podajesz własnych kluczy, PHP numeruje takie elementy od zera.'],
        ['Co zapisze się w $razem po $razem = koszt(8, 2);, gdy koszt zwraca iloczyn?', ['Nazwa funkcji','Dwa argumenty jako tablica','16'], 2, 'Przypisanie zapisuje wynik zwrócony przez wywołanie, nie argumenty.'],
        ['Jak odczytać Lublin z tablicy $uczen = ["miasto" => "Lublin", "klasa" => 4];?', ['$uczen["miasto"]','$uczen["Lublin"]','$uczen[1]'], 0, 'W nawiasie kwadratowym podajesz klucz miasto, nie wartość Lublin.'],
        ['W funkcji koszt($cena, $sztuki), czym jest $cena w definicji, a czym 8 w koszt(8, 2)?', ['Obie wartości są kluczami tablicy','Parametrem oraz argumentem','Argumentem oraz parametrem'], 1, 'Parametr to nazwa w definicji, argument to konkretna wartość wysłana przy wywołaniu.']
    ],
    'formularze': [
        ['Co określa action="odbierz.php" w znaczniku form?', ['Nazwę klucza w tablicy $_POST','Metodę przekazania pola','Adres skryptu obsługującego formularz'], 2, 'action wskazuje miejsce wysłania formularza; method wybiera sposób, a name nazwę pola.'],
        ['Co zostanie wysłane do PHP, jeśli wybrana opcja to <option value="2">Projektowanie</option>?', ['Wartość 2','Napis Projektowanie','Cały znacznik option'], 0, 'Etykietę widać na ekranie, ale formularz przesyła zawartość value.'],
        ['Który atrybut musi mieć pole, aby po wysłaniu miało klucz w PHP?', ['id','name','placeholder'], 1, 'Przeglądarka wysyła dane pod nazwą określoną przez name.'],
        ['Która metoda pasuje do prostego filtra, jeśli chcesz skopiować adres z aktualnym wyborem?', ['POST','Nie ma znaczenia, bo oba adresy zawierają dane','GET'], 2, 'GET zapisuje parametry w adresie, dzięki czemu ten sam wybór można otworzyć z linku.']
    ],
    'walidacja': [
        ['W podanym adresie nie ma parametru id. Co zwraca filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT) w tym zapisie?', ['null','false','0'], 0, 'Bez dodatkowych opcji null oznacza brak parametru, a false nieudaną walidację przesłanej wartości.'],
        ['Dlaczego zamiast if (!$id) warto sprawdzać $id === false i $id === null?', ['Żeby PHP wczytało metodę POST','Żeby nie pomylić zera z błędną wartością lub brakiem','Żeby automatycznie odrzucić każdą liczbę ujemną'], 1, 'Zero jest poprawną liczbą całkowitą; ewentualny zakaz zera trzeba sprawdzić osobno.'],
        ['Co sprawdza FILTER_VALIDATE_INT, gdy nie przekazano granic?', ['Czy ten numer istnieje w bazie','Czy wartość należy do listy kategorii','Czy wartość da się przyjąć jako liczbę całkowitą'], 2, 'Po sprawdzeniu typu osobno stosujesz zasady zadania, np. zakres lub listę kategorii.'],
        ['Co robi htmlspecialchars() użyte podczas wypisywania imienia między znacznikami HTML?', ['Przygotowuje znaki specjalne do pokazania jako tekst w HTML','Sprawdza, czy imię jest liczbą','Zmienia zawartość bazy danych'], 0, 'Funkcja przygotowuje zwracany tekst do wyświetlenia; nie waliduje zakresu ani nie zapisuje danych.']
    ],
    'polaczenie': [
        ['Po imporcie poprawnie otwierasz localhost, ale PHP nie może połączyć się z bazą. Co od razu sprawdzisz?', ['Czy przeglądarka ma zaznaczoną opcję Wyświetl źródło','Czy działa MySQL i czy nazwa bazy w skrypcie jest zgodna z importem','Czy w katalogu htdocs znajduje się plik CSS'], 1, 'Apache odpowiada za stronę; osobno muszą działać MySQL i poprawna konfiguracja połączenia.'],
        ['Po co wywołujesz mysqli_set_charset($conn, "utf8mb4")?', ['Żeby zamknąć połączenie','Żeby PHP pobrał automatycznie wszystkie tabele','Żeby ustawić kodowanie połączenia z bazą'], 2, 'Kodowanie połączenia wpływa na prawidłowe przesyłanie znaków, również polskich.'],
        ['Co zrobi try/catch, jeśli MySQLi zgłosi wyjątek mysqli_sql_exception podczas łączenia?', ['Wykona blok catch z komunikatem o problemie','Powtórzy połączenie automatycznie','Zignoruje wyjątek i pobierze dane'], 0, 'Przy zgłaszaniu wyjątków przez MySQLi catch przejmuje wskazany rodzaj błędu; ponowienie wymagałoby osobnej instrukcji.'],
        ['Co sprawdzasz po mysqli_connect(), jeżeli w ćwiczeniu wyłączono wyjątki MySQLi?', ['Czy mysqli_num_rows($conn) zwraca 0','Czy $conn === false; informacje diagnostyczne daje mysqli_connect_error()','Czy funkcja mysqli_close() zwróci listę tabel'], 1, 'Bez wyjątków nieudane połączenie może zwrócić false. mysqli_connect_error() dotyczy ostatniego błędu połączenia.']
    ],
    'select': [
        ['Po SELECT nazwa, cena FROM produkty funkcja mysqli_fetch_row() zwraca jeden wiersz. Jak odczytać cenę?', ['$wiersz["cena"]','$wiersz[1]','$wiersz["produkty"]'], 1, 'fetch_row numeruje kolumny w kolejności z SELECT, zaczynając od zera.'],
        ['Który argument mysqli_fetch_array() da dostęp do tej samej kolumny przez jej nazwę i przez indeks liczbowy?', ['MYSQLI_ASSOC','MYSQLI_NUM','MYSQLI_BOTH'], 2, 'MYSQLI_BOTH daje obydwa rodzaje kluczy. MYSQLI_ASSOC daje nazwy, a MYSQLI_NUM indeksy.'],
        ['Który zapis pobiera wszystkie pozostałe wiersze jako tablice z nazwami kolumn?', ['mysqli_fetch_all($wynik, MYSQLI_ASSOC)','mysqli_fetch_assoc($wynik)','mysqli_num_rows($wynik)'], 0, 'fetch_all zwraca tablicę wierszy, fetch_assoc pobiera jeden wiersz, a num_rows podaje liczbę.'],
        ['Co oznacza 0 zwrócone przez mysqli_num_rows() po udanym SELECT z warunkiem WHERE?', ['Zapytanie miało błąd składni','Żaden rekord nie spełnił warunku','Brakuje pierwszej kolumny o indeksie 0'], 1, 'Pusty wynik poprawnego SELECT różni się od błędu zapytania.']
    ],
    'lista-tabela': [
        ['Co powinno powstać dla każdego z trzech rekordów na liście punktowanej?', ['Osobny znacznik ul','Osobny znacznik table','Jeden znacznik li'], 2, 'Pętla powtarza li, a pojedynczą parę ul otwierasz i zamykasz poza nią.'],
        ['Który zestaw znaczników utworzy jeden wiersz danych z dwiema komórkami?', ['<tr><td>A</td><td>B</td></tr>','<td><tr>A</tr><tr>B</tr></td>','<table><li>A</li><li>B</li></table>'], 0, 'tr zawiera komórki td, a nie odwrotnie.'],
        ['Gdzie umieścisz komunikat „Brak wyników”, żeby na pustym wyniku pojawił się raz?', ['W każdym obrocie pętli generującej wiersze','Po sprawdzeniu, że wynik ma 0 wierszy, poza pętlą','W nagłówku każdej komórki td'], 1, 'Przy pustym wyniku pętla nie wykona się ani razu. Sprawdź liczebność osobno.'],
        ['Gdy SELECT zwraca nazwę z bazy do komórki tabeli, który zapis wyświetla ją jako tekst?', ['<?php $rekord["nazwa"]; ?>','<?= $rekord["nazwa"] = "" ?>','<?= htmlspecialchars($rekord["nazwa"], ENT_QUOTES, "UTF-8") ?>'], 2, 'Skrót <?= wypisuje wynik funkcji. htmlspecialchars przygotowuje tekst do umieszczenia w HTML.']
    ],
    'modyfikacja': [
        ['Która instrukcja dopisuje przygotowany rekord do tabeli?', ['INSERT INTO ... VALUES ...','UPDATE ... SET ...','SELECT ... FROM ...'], 0, 'INSERT dodaje wiersz, UPDATE zmienia istniejące wiersze, a SELECT je odczytuje.'],
        ['Kiedy DELETE FROM produkty WHERE id = 900 nie usuwa żadnego wiersza mimo poprawnego wykonania?', ['Zawsze, gdy istnieje klucz główny','Gdy nie ma produktu z id równym 900','Gdy istnieją w tabeli inne produkty'], 1, 'Polecenie działa tylko na wierszach dopasowanych przez WHERE.'],
        ['Po wykonaniu przygotowanego INSERT potrzebujesz liczby dodanych wierszy. Co odczytasz?', ['mysqli_num_rows()','mysqli_fetch_assoc()','mysqli_stmt_affected_rows()'], 2, 'Dla przygotowanego i wykonanego polecenia funkcja odczytuje liczbę zmienionych wierszy.'],
        ['Po co w INSERT stosuje się znak ? i wiąże z nim wartość z formularza?', ['Żeby wartość przekazać oddzielnie od treści polecenia SQL','Żeby wstawić znak zapytania jako nazwę produktu','Żeby nakazać bazie ponowne utworzenie tabeli'], 0, 'Parametr ? to miejsce na wartość; wiązanie przekazuje ją jako dane, nie jako fragment składni.']
    ],
    'require': [
        ['Co ma zostać wykonane jako pierwsze w skrypcie, w którym dołączony plik tworzy $conn?', ['mysqli_close($conn)','Dołączenie pliku przed pierwszym zapytaniem','Wyświetlenie wyniku z mysqli_fetch_assoc()'], 1, 'Połączenie musi istnieć, zanim użyje go mysqli_query().'],
        ['Co zwraca __DIR__, jeśli bieżący skrypt jest w folderze projektu?', ['Adres URL tej strony','Nazwę bazy danych','Ścieżkę folderu, w którym leży ten plik'], 2, '__DIR__ pozwala odnieść się do plików względem katalogu danego skryptu.'],
        ['Co stanie się, gdy wymaganego pliku nie ma, a błędu nie obsłużono?', ['require przerwie wykonywanie skryptu','Skrypt sam utworzy plik','Zapytanie wykona się na domyślnym połączeniu'], 0, 'require oznacza, że bez wskazanego pliku skrypt nie może normalnie kontynuować pracy.'],
        ['Czym różni się require_once od require w jednym wykonaniu skryptu?', ['Otwiera MySQL tylko do odczytu','Nie wykonuje ponownie pliku, który już dołączono','Zawsze bierze plik z htdocs, niezależnie od ścieżki'], 1, 'Końcówka _once zapewnia, że ten sam plik zostanie dołączony najwyżej raz.']
    ],
    'szczegoly': [
        ['Co powinno trafić do WHERE po poprawnym odczycie ?id=2 na podstronie z aktorem?', ['Imię aktora jako napis 2','Ścieżka do katalogu z obrazami','Ograniczenie id_aktora = 2'], 2, 'Id z adresu identyfikuje konkretny rekord; po walidacji użyjesz tej liczby w filtrze.'],
        ['W tabeli aktorów zapisano zdjęcie jako nazwę pliku adam.webp, a pliki leżą w folderze obrazy. Jaki src ma otrzymać img?', ['obrazy/adam.webp','actor.php?id=adam.webp','adam.webp/obrazy'], 0, 'src jest ścieżką, z której przeglądarka pobiera plik. W bazie jest tylko nazwa, nie treść obrazu.'],
        ['Jaką informację warto pokazać, gdy poprawne liczbowe ID nie występuje w bazie?', ['„Podaj identyfikator w postaci liczby”','„Nie znaleziono aktora”','Nazwę pierwszego rekordu zamiast brakującego'], 1, 'Poprawny format parametru i istnienie pasującego rekordu to dwa odrębne warunki.'],
        ['Aplikacja uważa id_aktora za liczbę całkowitą. Co zrobić z pustym parametrem id, zanim wykonasz SELECT?', ['Przyjąć id pierwszego aktora','Zbudować zapytanie i zaczekać na błąd MySQL','Odrzucić wartość i pokazać komunikat'], 2, 'Pusty parametr nie jest poprawnym identyfikatorem. Nie trzeba wysyłać zapytania do bazy.']
    ],
    'ciasteczka': [
        ['Dlaczego setcookie() wywołujemy przed wysłaniem HTML?', ['Ciasteczko jest przesyłane w nagłówku odpowiedzi HTTP','Przeglądarka musi wcześniej znać połączenie MySQL','HTML może zmienić typ zmiennej PHP'], 0, 'Nagłówek trzeba zaplanować przed wysłaniem treści odpowiedzi.'],
        ['Jaki czas wygaśnięcia ustawi ciasteczko na 60 sekund od teraz?', ['60','time() + 60','time() - 60'], 1, 'Trzeci argument setcookie() oznacza czas wygaśnięcia, nie samą liczbę sekund.'],
        ['Czy nowa wartość ustawiona przez setcookie() automatycznie zastępuje $_COOKIE w bieżącym wykonaniu?', ['Tak, także bez odpowiedzi serwera','Tak, ale wyłącznie w metodzie POST','Nie, pojawi się po odesłaniu ciasteczka w kolejnym żądaniu'], 2, 'Bieżące $_COOKIE opisuje żądanie, które już dotarło. Nowa wartość jedzie w odpowiedzi.'],
        ['Co zobaczy licznik oparty tylko na ciasteczku po usunięciu go i ponownym otwarciu strony?', ['Stan początkowy zamiast poprzedniego licznika','Wartość z sesji MySQL','Poprzednią wartość niezależnie od ciasteczka'], 0, 'Po usunięciu pliku cookie przeglądarka nie wysyła zapisanej w nim wartości.']
    ],
    'sesje': [
        ['Co robi unset($_SESSION["licznik"]) po session_start()?', ['Usuwa wszystkie dane sesji','Usuwa wskazany klucz licznik, pozostawiając inne','Kończy działanie XAMPP'], 1, 'unset usuwa tylko element wskazany w nawiasie.'],
        ['Gdzie po rozpoczęciu sesji ustawisz nazwę użytkownika, by odczytać ją na następnej podstronie w tej samej sesji?', ['$_GET["uzytkownik"]','Zwykła lokalna zmienna $uzytkownik','$_SESSION["uzytkownik"]'], 2, 'Dane w zmiennej lokalnej nie są zachowywane w następnym żądaniu, a sesja umożliwia ich odczyt.'],
        ['Czy session_start() należy wywołać przed pierwszym HTML skryptu używającego sesji?', ['Tak, aby PHP mogło obsłużyć nagłówki sesji','Nie, bo session_start() tworzy element HTML','Nie, wystarczy wpisać wartość do adresu'], 0, 'Rozpoczęcie sesji może wymagać wysłania nagłówków, więc umieść je przed treścią.'],
        ['Jak najprościej sprawdzisz, czy panel odczytuje nazwę zapisaną w bieżącej sesji?', ['Dopiszesz nazwę do adresu panelu i odczytasz $_GET','Otworzysz panel po ustawieniu klucza w tej samej przeglądarce i porównasz z nowym oknem prywatnym','Sprawdzisz wyłącznie, czy w źródle HTML jest kod session_start()'], 1, 'Ponowne żądanie w tej samej sesji ma dostęp do zapisanego klucza; świeże okno prywatne zwykle go nie ma.']
    ]
};
