globalThis.PhpBasic = {
  "start": [
    "echo \"Witaj w pracowni!\";",
    "Zmień powitanie na „Dzień dobry”.",
    "Dzień dobry"
  ],
  "zmienne": [
    "$cena = 5;\n$ile = 2;\necho $cena * $ile;",
    "Zmień liczbę sztuk na 3.",
    "15"
  ],
  "petle": [
    "for ($i = 1; $i <= 3; $i++) {\n    echo $i . \" \";\n}",
    "Zmień górną granicę na 4.",
    "1 2 3 4"
  ],
  "funkcje-tablice": [
    "function suma($a, $b) {\n    return $a + $b;\n}\n$ceny = [3, 5];\necho suma($ceny[0], $ceny[1]);",
    "Zmień drugą cenę na 7. Indeks 0 wskazuje pierwszą cenę.",
    "10"
  ],
  "warunki": [
    "$wiek = 17;\nif ($wiek >= 18) {\n    echo \"Bilet normalny\";\n} else {\n    echo \"Bilet ulgowy\";\n}",
    "Zmień wiek na 18.",
    "Bilet normalny"
  ],
  "polaczenie": [
    "$db = mysqli_connect(\"localhost\", \"root\", \"\", \"sklep_gitbook_inf03\");\nmysqli_set_charset($db, \"utf8mb4\");\necho \"Połączono\";\nmysqli_close($db);",
    "Po imporcie sklep.sql uruchom plik. Wskaż argument, który wybiera bazę.",
    "Połączono. Nazwa bazy to sklep_gitbook_inf03."
  ],
  "select": [
    "$db = mysqli_connect(\"localhost\", \"root\", \"\", \"sklep_gitbook_inf03\");\nmysqli_set_charset($db, \"utf8mb4\");\n$wynik = mysqli_query($db, \"SELECT nazwa, cena FROM produkty ORDER BY id_produktu\");\nwhile ($produkt = mysqli_fetch_assoc($wynik)) {\n    echo htmlspecialchars($produkt[\"nazwa\"]) . \"<br>\";\n}\nmysqli_close($db);",
    "Przed ORDER BY dodaj WHERE cena > 50.",
    "Klawiatura"
  ],
  "formularze": [
    "<form method=\"post\">\n    <label>Imię <input name=\"imie\"></label>\n    <button>Wyślij</button>\n</form>\n<?php\nif (isset($_POST[\"imie\"])) {\n    echo \"Witaj, \" . htmlspecialchars($_POST[\"imie\"]);\n}",
    "Wpisz Ola i wyślij formularz. name określa klucz odczytany przez PHP.",
    "Witaj, Ola"
  ],
  "wyswietlanie": [
    "$db = mysqli_connect(\"localhost\", \"root\", \"\", \"sklep_gitbook_inf03\");\nmysqli_set_charset($db, \"utf8mb4\");\n$wynik = mysqli_query($db, \"SELECT nazwa, cena FROM produkty ORDER BY id_produktu\");\necho \"<ul>\";\nwhile ($produkt = mysqli_fetch_assoc($wynik)) {\n    echo \"<li>\" . htmlspecialchars($produkt[\"nazwa\"]) . \"</li>\";\n}\necho \"</ul>\";\nmysqli_close($db);",
    "Przed ORDER BY dopisz WHERE cena < 50.",
    "Dwa punkty listy — Mysz i Podkładka."
  ],
  "lista": [
    "$db = mysqli_connect(\"localhost\", \"root\", \"\", \"sklep_gitbook_inf03\");\nmysqli_set_charset($db, \"utf8mb4\");\n$wynik = mysqli_query($db, \"SELECT nazwa, cena FROM produkty ORDER BY id_produktu\");\necho \"<ul>\";\nwhile ($produkt = mysqli_fetch_assoc($wynik)) {\n    echo \"<li>\" . htmlspecialchars($produkt[\"nazwa\"]) . \"</li>\";\n}\necho \"</ul>\";\nmysqli_close($db);",
    "Zamień ul na ol w obu znacznikach.",
    "Numerowana lista trzech produktów."
  ],
  "tabela": [
    "$db = mysqli_connect(\"localhost\", \"root\", \"\", \"sklep_gitbook_inf03\");\nmysqli_set_charset($db, \"utf8mb4\");\n$wynik = mysqli_query($db, \"SELECT nazwa, cena FROM produkty ORDER BY id_produktu\");\necho \"<table><tr><th>Produkt</th><th>Cena</th></tr>\";\nwhile ($produkt = mysqli_fetch_assoc($wynik)) {\n    echo \"<tr><td>\" . htmlspecialchars($produkt[\"nazwa\"]) . \"</td>\";\n    echo \"<td>\" . $produkt[\"cena\"] . \"</td></tr>\";\n}\necho \"</table>\";\nmysqli_close($db);",
    "Zmień ORDER BY id_produktu na ORDER BY cena.",
    "Pierwszy wiersz danych zawiera Podkładkę i cenę 12.50."
  ],
  "echo": [
    "$produkt = [\"nazwa\" => \"Mysz\", \"cena\" => 50];\necho $produkt[\"nazwa\"];",
    "Zamiast nazwy wypisz cenę.",
    "50"
  ],
  "modyfikacja": [
    "$db = mysqli_connect(\"localhost\", \"root\", \"\", \"sklep_gitbook_inf03\");\nmysqli_set_charset($db, \"utf8mb4\");\nmysqli_query($db, \"UPDATE produkty SET cena = 15 WHERE id_produktu = 3\");\nmysqli_close($db);",
    "Na bazie ćwiczeniowej ustaw cenę produktu 3 na 15. Sprawdź ją w phpMyAdmin, potem przywróć 12.50.",
    "Zmienia się cena jednego produktu."
  ],
  "aktorzy": [
    "<a href=\"?id=2\">Pokaż produkt 2</a>\n<?php\nif (isset($_GET[\"id\"])) {\n    echo \"Wybrany numer: \" . (int) $_GET[\"id\"];\n}",
    "Zmień numer na 3 w adresie i w opisie odnośnika. Kliknij go. Pełny przykład z obrazami znajdziesz poniżej.",
    "Wybrany numer: 3"
  ],
  "ciasteczka": [
    "setcookie(\"motyw\", \"jasny\", time() + 3600);\nif (isset($_COOKIE[\"motyw\"])) {\n    echo $_COOKIE[\"motyw\"] === \"jasny\" ? \"Jasny motyw\" : \"Inny motyw\";\n}",
    "Uruchom plik i odśwież go, aby przeglądarka odesłała ciasteczko.",
    "Jasny motyw"
  ],
  "sesje": [
    "session_start();\n$_SESSION[\"grupa\"] = \"4ip\";\necho $_SESSION[\"grupa\"];",
    "Zmień oznaczenie klasy na 4i.",
    "4i"
  ]
};
