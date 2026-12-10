globalThis.PhpCourse = [
  {
    "name": "Podstawy PHP",
    "lessons": [
      {
        "id": 1,
        "group": "Podstawy PHP",
        "title": "Pierwszy skrypt PHP w XAMPP",
        "overview": "<p><strong>Cel:</strong> Uruchomisz pierwszy plik PHP przez Apache.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li><code>&lt;?php</code> otwiera kod PHP. <code>echo</code> wypisuje tekst. Instrukcję zakończ średnikiem.</li><li>PHP wykonuje się na serwerze. W przeglądarce widzisz wynik działania, nie kod PHP.</li></ol><h3>Przykład · start.php</h3><pre><code class=\"language-php\">&lt;?php\necho &#39;Pracownia działa&#39;;\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>W XAMPP włącz Apache. Zapisz <code>start.php</code> w <code>C:\\xampp\\htdocs\\php-inf03</code>. Wejdź na <code>http://localhost/php-inf03/start.php</code>.</li><li>Zmień napis na „Witaj w pracowni” i odśwież stronę.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Pojawi się nowy napis. Jeżeli widzisz kod lub adres zaczyna się od <code>file:///</code>, wróć do adresu z <code>localhost</code>.</p>",
        "quiz": [
          {
            "prompt": "Który program przetwarza żądanie otwarcia lokalnego pliku PHP po wpisaniu <code>localhost</code>?",
            "options": [
              "Edytor kodu",
              "Serwer Apache z PHP",
              "phpMyAdmin."
            ],
            "answer": 1
          },
          {
            "prompt": "Co zrobi <code>echo &#39;Gotowe&#39;;</code>?",
            "options": [
              "Utworzy plik",
              "Uruchomi bazę",
              "Wyśle tekst do odpowiedzi."
            ],
            "answer": 2
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "W <code>start.php</code> zmień napis na <code>Portal INF.03</code>. Po odświeżeniu powinien pojawić się dokładnie ten napis.",
            "files": [
              {
                "name": "start.php",
                "content": "<?php\necho 'Pracownia działa';\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Napraw kod <code>&lt;?php echo Pracownia działa</code>. Po poprawce program powinien wypisać <code>Pracownia działa</code>. Wskaż oba poprawione miejsca.",
            "files": [
              {
                "name": "start.php",
                "content": "<?php\necho Pracownia działa\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Utwórz <code>powitanie.php</code>. Dwiema instrukcjami <code>echo</code> wygeneruj nagłówek <code>&lt;h1&gt;Pracownia&lt;/h1&gt;</code> i akapit <code>&lt;p&gt;Start kursu PHP&lt;/p&gt;</code>. Sprawdź widok i wygenerowane źródło strony.",
            "files": [
              {
                "name": "powitanie.php",
                "content": "<?php\n// Wygeneruj nagłówek i akapit.\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "start.php",
            "content": "<?php\necho 'Pracownia działa';\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-1-wprowadzenie-do-php",
        "extra": false
      },
      {
        "id": 2,
        "group": "Podstawy PHP",
        "title": "Zmienne, typy i operatory",
        "overview": "<p><strong>Cel:</strong> Policzysz wartość zamówienia i wyświetlisz ją z jednostką.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Zmienne zaczynają się od <code>$</code>. Liczby zapisuj bez apostrofów, a tekst w apostrofach. W kodzie stosuj kropkę dziesiętną: <code>12.50</code>.</li><li><code>*</code> mnoży. <code>.</code> łączy tekst. <code>number_format()</code> służy do wyświetlenia wyniku, nie do obliczeń.</li></ol><h3>Przykład · obliczenia.php</h3><pre><code class=\"language-php\">&lt;?php\n$produkt = &#39;Przewód HDMI&#39;;\n$cena = 12.50;\n$sztuki = 3;\n$razem = $cena * $sztuki;\n\necho $produkt . &#39; — &#39; . number_format($razem, 2, &#39;,&#39;, &#39; &#39;) . &#39; zł&#39;;\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Uruchom <code>obliczenia.php</code> przez <code>localhost</code>.</li><li>Ustaw cenę 7,50 zł i 4 sztuki. Zmień wartości zmiennych, nie tekst wyniku.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Zobaczysz „Przewód HDMI — 30,00 zł”. Przy 0 sztukach wynik to 0,00 zł.</p>",
        "quiz": [
          {
            "prompt": "Który operator łączy tekst w PHP?",
            "options": [
              "<code>+</code>",
              "<code>.</code>",
              "<code>&amp;</code>."
            ],
            "answer": 1
          },
          {
            "prompt": "Co zwraca <code>number_format</code>?",
            "options": [
              "Sformatowany tekst",
              "Tablicę",
              "Wartość logiczną."
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Uzupełnij <code>$wartosc = $cena __ $sztuki;</code>. Dla ceny 7,50 zł i 4 sztuk wypisz <code>30,00 zł</code>.",
            "files": [
              {
                "name": "obliczenia.php",
                "content": "<?php\n$cena = 7.50;\n$sztuki = 4;\n// Uzupełnij operator mnożenia w wyrażeniu.\n$wartosc = $cena __ $sztuki;\necho number_format($wartosc, 2, ',', ' ') . ' zł';\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Napraw <code>echo &#39;Razem: &#39; + ($cena * $sztuki);</code>. Dopisz jednostkę. Dla 5 zł i 6 sztuk oczekiwany wynik to <code>Razem: 30 zł</code>.",
            "files": [
              {
                "name": "obliczenia.php",
                "content": "<?php\n$cena = 5;\n$sztuki = 6;\necho 'Razem: ' + ($cena * $sztuki);\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Policz wartość dwóch pozycji i dodaj koszt dostawy. Sprawdź, że 2 × 15 zł + 3 × 4,50 zł + 9 zł daje <code>52,50 zł</code>. Przy zerowej liczbie sztuk obu produktów wynik to <code>9,00 zł</code>.",
            "files": [
              {
                "name": "dostawa.php",
                "content": "<?php\n$sztukiA = 2;\n$cenaA = 15;\n$sztukiB = 3;\n$cenaB = 4.50;\n$dostawa = 9;\n\n// Oblicz i wyświetl wartość zamówienia.\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "obliczenia.php",
            "content": "<?php\n$produkt = 'Przewód HDMI';\n$cena = 12.50;\n$sztuki = 3;\n$razem = $cena * $sztuki;\n\necho $produkt . ' — ' . number_format($razem, 2, ',', ' ') . ' zł';\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-2-zmienne-i-typy-danych",
        "extra": false
      },
      {
        "id": 3,
        "group": "Podstawy PHP",
        "title": "Instrukcje warunkowe",
        "overview": "<p><strong>Cel:</strong> Wybierzesz komunikat zależnie od wartości.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li><code>if</code> sprawdza pierwszy warunek, <code>elseif</code> następny, a <code>else</code> obsługuje pozostałe sytuacje.</li><li>W przykładzie najpierw sprawdź zero. Gdy zaczniesz od <code>&lt;= 2</code>, zero również spełni ten warunek.</li></ol><h3>Przykład · miejsca.php</h3><pre><code class=\"language-php\">&lt;?php\n$liczbaMiejsc = 2;\n\nif ($liczbaMiejsc === 0) {\n    echo &#39;Brak miejsc&#39;;\n} elseif ($liczbaMiejsc &lt;= 2) {\n    echo &#39;Ostatnie miejsca&#39;;\n} else {\n    echo &#39;Są wolne miejsca&#39;;\n}\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>W <code>miejsca.php</code> ustaw kolejno 0, 2 i 3 miejsca.</li><li>Dopisz osobny komunikat dla wartości ujemnej. Sprawdź również −1.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> 0: „Brak miejsc”; 2: „Ostatnie miejsca”; 3: „Są wolne miejsca”; −1: komunikat o niepoprawnej wartości.</p>",
        "quiz": [
          {
            "prompt": "Czy <code>&#39;2&#39; === 2</code> jest prawdziwe?",
            "options": [
              "Tak",
              "Nie."
            ],
            "answer": 1
          },
          {
            "prompt": "Który warunek obejmuje obie granice zakresu 1–5?",
            "options": [
              "<code>$x &gt; 1 &amp;&amp; $x &lt; 5</code>",
              "<code>$x &lt;= 1 || $x &gt;= 5</code>",
              "<code>$x &gt;= 1 &amp;&amp; $x &lt;= 5</code>."
            ],
            "answer": 2
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Uzupełnij operator w <code>if ($miejsca __ 0)</code> tak, aby wartość całkowita 0 dawała napis <code>Brak miejsc</code>, a 1 napis <code>Są miejsca</code>.",
            "files": [
              {
                "name": "miejsca.php",
                "content": "<?php\n$miejsca = 0;\nif ($miejsca __ 0) {\n    echo 'Brak miejsc';\n} else {\n    echo 'Są miejsca';\n}\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Napraw kolejność gałęzi, gdy przy 0 pojawia się <code>Ostatnie miejsca</code>. Po poprawce dla 0 ma się pojawić <code>Brak miejsc</code>, dla 2 <code>Ostatnie miejsca</code>, a dla 3 <code>Są wolne miejsca</code>.",
            "files": [
              {
                "name": "miejsca.php",
                "content": "<?php\n$miejsca = 0;\nif ($miejsca < 3) {\n    echo 'Ostatnie miejsca';\n} elseif ($miejsca === 0) {\n    echo 'Brak miejsc';\n} else {\n    echo 'Są wolne miejsca';\n}\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Napisz klasyfikator kosztu. Kwota ujemna daje <code>Błąd danych</code>, od 0 do poniżej 50 zł wynik to <code>Zakup mały</code>, od 50 do poniżej 100 zł <code>Zakup średni</code>, od 100 zł <code>Zakup duży</code>. Sprawdź −1, 0, 49,99, 50 i 100.",
            "files": [
              {
                "name": "zakup.php",
                "content": "<?php\n$kwota = 49.99;\n\n// Ustal kategorię zakupu na podstawie kwoty.\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "miejsca.php",
            "content": "<?php\n$liczbaMiejsc = 2;\n\nif ($liczbaMiejsc === 0) {\n    echo 'Brak miejsc';\n} elseif ($liczbaMiejsc <= 2) {\n    echo 'Ostatnie miejsca';\n} else {\n    echo 'Są wolne miejsca';\n}\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-5-instrukcje-warunkowe-w-php",
        "extra": false
      },
      {
        "id": 4,
        "group": "Podstawy PHP",
        "title": "Pętle for i while",
        "overview": "<p><strong>Cel:</strong> Wygenerujesz listę elementów w pętli.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li><code>for</code> pasuje, gdy wiesz, ile razy wykonać czynność. W przykładzie licznik rośnie od 1 do 3.</li><li><code>while</code> powtarza blok, dopóki warunek jest prawdziwy. Później użyjesz go do przechodzenia po wynikach SELECT.</li></ol><h3>Przykład · stanowiska.php</h3><pre><code class=\"language-php\">&lt;?php\necho &#39;&lt;ol&gt;&#39;;\nfor ($numer = 1; $numer &lt;= 3; $numer++) {\n    echo &#39;&lt;li&gt;Stanowisko &#39; . $numer . &#39;&lt;/li&gt;&#39;;\n}\necho &#39;&lt;/ol&gt;&#39;;\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Uruchom <code>stanowiska.php</code>. Sprawdź, co znajduje się wewnątrz pętli.</li><li>Rozszerz listę do pięciu stanowisk. Zmień warunek, zamiast powielać <code>echo</code>.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Lista ma pięć pozycji. Pierwsza to „Stanowisko 1”, ostatnia „Stanowisko 5”.</p>",
        "quiz": [
          {
            "prompt": "Ile razy wykona się <code>for ($i = 0; $i &lt; 4; $i++)</code>?",
            "options": [
              "3",
              "4",
              "5."
            ],
            "answer": 1
          },
          {
            "prompt": "Gdzie umieścić <code>&lt;li&gt;</code> przy generowaniu listy?",
            "options": [
              "Wewnątrz pętli",
              "Przed pętlą",
              "Po pętli."
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Zmień granicę przykładowej pętli tak, by wyświetlić stanowiska od 1 do 5.",
            "files": [
              {
                "name": "stanowiska.php",
                "content": "<?php\nfor ($i = 1; $i <= 3; $i++) {\n    echo '<p>Stanowisko ' . $i . '</p>';\n}\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "W kodzie <code>for ($i = 1; $i &lt; 5; $i++)</code> napraw warunek tak, by lista kończyła się na 5. Wypisz również numer pierwszej wartości, dla której pętla zakończy pracę.",
            "files": [
              {
                "name": "stanowiska.php",
                "content": "<?php\nfor ($i = 1; $i < 5; $i++) {\n    echo '<p>Stanowisko ' . $i . '</p>';\n}\n// Po pętli wypisz wartość zmiennej $i.\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Wygeneruj tabelę z wierszami dla liczb 2, 4, 6, 8 i 10. W drugiej kolumnie pokaż kwadraty. Pierwszy wiersz danych to <code>2 | 4</code>, ostatni <code>10 | 100</code>.",
            "files": [
              {
                "name": "kwadraty.php",
                "content": "<?php\n// Wygeneruj tabelę z liczbami i ich kwadratami.\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "stanowiska.php",
            "content": "<?php\necho '<ol>';\nfor ($numer = 1; $numer <= 3; $numer++) {\n    echo '<li>Stanowisko ' . $numer . '</li>';\n}\necho '</ol>';\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-3-petle-w-php",
        "extra": false
      },
      {
        "id": 5,
        "group": "Podstawy PHP",
        "title": "Tablice i foreach",
        "overview": "<p><strong>Cel:</strong> Odczytasz wiersz danych po nazwie pola.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li><code>foreach</code> pobiera kolejno każdy element tablicy. W przykładzie pojedynczy element zapisujemy jako <code>$zestaw</code>.</li><li><code>$zestaw['nazwa']</code> wybiera nazwę z wiersza. Tak samo odczytasz później pole rekordu z MySQL.</li></ol><h3>Przykład · zestawy.php</h3><pre><code class=\"language-php\">&lt;?php\n$zestawy = [\n    [&#39;nazwa&#39; =&gt; &#39;Robot&#39;, &#39;miejsca&#39; =&gt; 12],\n    [&#39;nazwa&#39; =&gt; &#39;Druk 3D&#39;, &#39;miejsca&#39; =&gt; 10],\n];\n\necho &#39;&lt;ul&gt;&#39;;\nforeach ($zestawy as $zestaw) {\n    echo &#39;&lt;li&gt;&#39; . $zestaw[&#39;nazwa&#39;] . &#39; — &#39; . $zestaw[&#39;miejsca&#39;] . &#39;&lt;/li&gt;&#39;;\n}\necho &#39;&lt;/ul&gt;&#39;;\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Uruchom <code>zestawy.php</code>. Porównaj tablicę z wynikiem na stronie.</li><li>Dodaj do tablicy trzeci zestaw „Elektronika” z 8 miejscami. Nie zmieniaj pętli.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Pojawią się trzy pozycje, w tym „Elektronika — 8”.</p>",
        "quiz": [
          {
            "prompt": "Jak odczytasz liczbę miejsc z rekordu <code>$zestaw</code>?",
            "options": [
              "<code>$zestaw[&#39;miejsca&#39;]</code>",
              "<code>$miejsca[&#39;zestaw&#39;]</code>",
              "<code>$zestaw(&#39;miejsca&#39;)</code>."
            ],
            "answer": 0
          },
          {
            "prompt": "Co zwykle przechowuje <code>$zestaw</code> w powyższej pętli?",
            "options": [
              "Całą tablicę",
              "Licznik iteracji",
              "Bieżący rekord."
            ],
            "answer": 2
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Wyświetl wyłącznie nazwy z powyższej tablicy. Wynik zawiera dwie pozycje: <code>Robot</code> i <code>Druk 3D</code>.",
            "files": [
              {
                "name": "zestawy.php",
                "content": "<?php\n$zestawy = [\n    ['nazwa' => 'Robot', 'miejsca' => 12],\n    ['nazwa' => 'Druk 3D', 'miejsca' => 10],\n];\n\necho '<ul>';\nforeach ($zestawy as $zestaw) {\n    echo '<li>' . $zestaw['nazwa'] . ' — ' . $zestaw['miejsca'] . '</li>';\n}\necho '</ul>';\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "W <code>foreach ($zestawy as $zestaw)</code> napraw <code>echo $zestawy[&#39;nazwa&#39;];</code>. Dodaj trzeci rekord i sprawdź, czy każda nazwa pojawia się raz.",
            "files": [
              {
                "name": "zestawy.php",
                "content": "<?php\n$zestawy = [\n    ['nazwa' => 'Robot', 'miejsca' => 12],\n    ['nazwa' => 'Druk 3D', 'miejsca' => 10],\n];\n\nforeach ($zestawy as $zestaw) {\n    echo $zestawy['nazwa'];\n}\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Dodaj pole <code>aktywny</code> z wartością logiczną do każdego rekordu. Wyświetl tylko aktywne rekordy i podaj łączną liczbę ich miejsc. Włącz Robot (12) oraz Elektronikę (8). Wyłącz Druk 3D (10). Wynikiem są dwie pozycje i 20 miejsc.",
            "files": [
              {
                "name": "zestawy.php",
                "content": "<?php\n$zestawy = [\n    ['nazwa' => 'Robot', 'miejsca' => 12],\n    ['nazwa' => 'Druk 3D', 'miejsca' => 10],\n];\n\n// Uzupełnij dane, wyświetl aktywne zestawy i zsumuj miejsca.\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "zestawy.php",
            "content": "<?php\n$zestawy = [\n    ['nazwa' => 'Robot', 'miejsca' => 12],\n    ['nazwa' => 'Druk 3D', 'miejsca' => 10],\n];\n\necho '<ul>';\nforeach ($zestawy as $zestaw) {\n    echo '<li>' . $zestaw['nazwa'] . ' — ' . $zestaw['miejsca'] . '</li>';\n}\necho '</ul>';\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-4-funkcje-i-tablice-w-php",
        "extra": false
      },
      {
        "id": 6,
        "group": "Podstawy PHP",
        "title": "Funkcje i return",
        "overview": "<p><strong>Cel:</strong> Wydzielisz małe obliczenie do funkcji.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Parametry to dane przekazane do funkcji. <code>return</code> zwraca wynik do miejsca wywołania. Nie wypisuje go samodzielnie.</li><li>Na tym etapie wystarczy rozpoznać definicję oraz wywołanie funkcji. Połączenie z bazą nie wymaga pisania własnych klas ani funkcji.</li></ol><h3>Przykład · funkcje.php</h3><pre><code class=\"language-php\">&lt;?php\nfunction koszt(float $cena, int $sztuki): float\n{\n    return $cena * $sztuki;\n}\n\n$wartosc = koszt(7.5, 4);\necho number_format($wartosc, 2, &#39;,&#39;, &#39; &#39;) . &#39; zł&#39;;\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>W <code>funkcje.php</code> znajdź definicję <code>koszt()</code> i jej wywołanie.</li><li>Wywołaj funkcję z ceną 12 zł i 3 sztukami. Wyświetl zwrócony wynik.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Pojawi się 36,00 zł.</p>",
        "quiz": [
          {
            "prompt": "Która instrukcja oddaje wartość kodowi wywołującemu funkcję?",
            "options": [
              "<code>echo</code>",
              "<code>return</code>",
              "<code>function</code>."
            ],
            "answer": 1
          },
          {
            "prompt": "Ile parametrów przyjmuje <code>koszt</code>?",
            "options": [
              "1",
              "2",
              "3."
            ],
            "answer": 1
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Uzupełnij ciało funkcji <code>podwoj(int $liczba): int</code> za pomocą <code>return</code>. Dla 5 oczekuj 10, a dla 0 oczekuj 0.",
            "files": [
              {
                "name": "funkcje.php",
                "content": "<?php\nfunction podwoj(int $liczba): int {\n    // Uzupełnij ciało funkcji.\n}\necho podwoj(5);\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "W <code>koszt</code> zamień błędne <code>echo $cena * $sztuki;</code> na instrukcję dającą wartość do dalszych obliczeń. Sprawdź, że <code>koszt(8, 5) + 10</code> daje 50.",
            "files": [
              {
                "name": "funkcje.php",
                "content": "<?php\nfunction koszt(int $cena, int $sztuki) {\n    echo $cena * $sztuki;\n}\necho koszt(8, 5) + 10;\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Przygotuj funkcję <code>zaZestawy</code>, która przyjmuje liczbę zestawów i koszt jednego. Zwróć łączną cenę z 10% rabatem dla co najmniej 5 zestawów. Przy cenie 10 zł koszt czterech zestawów to 40 zł, pięciu to 45 zł, a zera to 0 zł.",
            "files": [
              {
                "name": "rabat.php",
                "content": "<?php\nfunction zaZestawy(int $liczba, float $cena): float {\n    // Zwróć cenę uwzględniającą próg rabatu.\n}\necho zaZestawy(5, 10);\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "funkcje.php",
            "content": "<?php\nfunction koszt(float $cena, int $sztuki): float\n{\n    return $cena * $sztuki;\n}\n\n$wartosc = koszt(7.5, 4);\necho number_format($wartosc, 2, ',', ' ') . ' zł';\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-4-funkcje-i-tablice-w-php",
        "extra": true
      },
      {
        "id": 7,
        "group": "Podstawy PHP",
        "title": "PHP wewnątrz HTML",
        "overview": "<p><strong>Cel:</strong> Wstawisz wynik PHP między zwykłe znaczniki HTML.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Stały układ zapisz w HTML. Kod PHP wstaw tylko tam, gdzie ma pojawić się wartość zmiennej.</li><li>W <code>&lt;?php echo $nazwa; ?&gt;</code> instrukcja <code>echo</code> wypisuje zawartość zmiennej. Zapisz instrukcję ze średnikiem, tak jak w pierwszej lekcji.</li><li>Najpierw ustaw wartości zmiennych na górze pliku, później wyświetl je w nagłówku i akapicie.</li></ol><h3>Przykład · pracownia.php</h3><pre><code class=\"language-php\">&lt;?php\n$nazwa = &#39;Pracownia robotyki&#39;;\n$miejsca = 12;\n?&gt;\n&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;pl&quot;&gt;\n&lt;head&gt;\n    &lt;meta charset=&quot;UTF-8&quot;&gt;\n    &lt;title&gt;Pracownia szkolna&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;main&gt;\n        &lt;section&gt;\n            &lt;h1&gt;&lt;?php echo $nazwa; ?&gt;&lt;/h1&gt;\n            &lt;p&gt;Liczba miejsc: &lt;?php echo $miejsca; ?&gt;&lt;/p&gt;\n        &lt;/section&gt;\n    &lt;/main&gt;\n&lt;/body&gt;\n&lt;/html&gt;\n</code></pre><p class=\"note\"><strong>Na później:</strong> <a href=\"#przyklady/tekst-w-html\">Tekst z formularza lub bazy w HTML</a>.</p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Uruchom <code>pracownia.php</code> przez <code>localhost</code>.</li><li>Zmień nazwę pracowni na „Pracownia elektroniki”, a liczbę miejsc na 8. Zmieniaj tylko wartości zmiennych, nie kod HTML.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Nagłówek pokazuje „Pracownia elektroniki”, a akapit „Liczba miejsc: 8”.</p>",
        "quiz": [
          {
            "prompt": "Co robi <code>&lt;?php echo $miejsca; ?&gt;</code>?",
            "options": [
              "Deklaruje zmienną",
              "Wyświetla jej wartość",
              "Otwiera bazę."
            ],
            "answer": 1
          },
          {
            "prompt": "Co zmienić, by nagłówek wyświetlił „Pracownia elektroniki”?",
            "options": [
              "Wartość zmiennej <code>$nazwa</code>",
              "Znacznik <code>&lt;h1&gt;</code> na <code>&lt;p&gt;</code>",
              "Wartość zmiennej <code>$miejsca</code>"
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Wypisz w akapicie liczbę z <code>$miejsca</code>. Dla 8 odczytaj <code>Liczba miejsc: 8</code>.",
            "files": [
              {
                "name": "pracownia.php",
                "content": "<?php $miejsca = 8; ?>\n<p>Liczba miejsc: <!-- wypisz wartość --></p>\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Uzupełnij nagłówek i akapit dwiema instrukcjami <code>echo</code>. Teksty pochodzą ze zmiennych <code>$nazwa</code> i <code>$opiekun</code>.",
            "files": [
              {
                "name": "pracownia.php",
                "content": "<?php\n$nazwa = 'Druk 3D';\n$opiekun = 'Anna Nowak';\n?>\n<h1><!-- wypisz nazwę --></h1>\n<p>Opiekun: <!-- wypisz opiekuna --></p>\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Przygotuj dwie sekcje. W pierwszej wyświetl nazwę pracowni, a w drugiej wygeneruj trzy wiersze tabeli z przygotowanej w kodzie tablicy rekordów. Sprawdź nagłówek i liczbę wierszy.",
            "files": [
              {
                "name": "pracownia.php",
                "content": "<?php\n// Przygotuj dane pracowni, a następnie wygeneruj dwie sekcje w HTML.\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "pracownia.php",
            "content": "<?php\n$nazwa = 'Pracownia robotyki';\n$miejsca = 12;\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Pracownia szkolna</title>\n</head>\n<body>\n    <main>\n        <section>\n            <h1><?php echo $nazwa; ?></h1>\n            <p>Liczba miejsc: <?php echo $miejsca; ?></p>\n        </section>\n    </main>\n</body>\n</html>\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-wyswietlanie-z-tablic-w-echo",
        "extra": false
      }
    ]
  },
  {
    "name": "Formularze",
    "lessons": [
      {
        "id": 8,
        "group": "Formularze",
        "title": "Formularz GET",
        "overview": "<p><strong>Cel:</strong> Odczytasz pole formularza GET i rozpoznasz je w adresie.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Pole <code>name=\"q\"</code> odczytasz jako <code>$_GET['q']</code>. <code>?? ''</code> podstawia pusty tekst przed pierwszym wysłaniem.</li><li>GET pasuje do szukania i filtrowania. Wartość pojawia się po znaku <code>?</code> w adresie.</li></ol><h3>Przykład · szukaj.php</h3><pre><code class=\"language-php\">&lt;?php\n$dane = $_GET[&#39;q&#39;] ?? &#39;&#39;;\n$q = is_string($dane) ? trim($dane) : &#39;&#39;;\n?&gt;\n&lt;form method=&quot;get&quot;&gt;\n    &lt;label for=&quot;szukaj&quot;&gt;Szukana nazwa&lt;/label&gt;\n    &lt;input id=&quot;szukaj&quot; name=&quot;q&quot; value=&quot;&lt;?= htmlspecialchars($q) ?&gt;&quot;&gt;\n    &lt;button type=&quot;submit&quot;&gt;Szukaj&lt;/button&gt;\n&lt;/form&gt;\n&lt;?php if ($q !== &#39;&#39;): ?&gt;\n    &lt;p&gt;Szukasz: &lt;?= htmlspecialchars($q) ?&gt;&lt;/p&gt;\n&lt;?php endif; ?&gt;\n</code></pre><p class=\"note\"><strong>Na tej lekcji ćwiczysz formularz.</strong> Zostaw gotowe <code>htmlspecialchars()</code> przy wypisywaniu wpisanego tekstu. Dzięki temu przeglądarka pokaże go jako tekst. Rozwinięcie: <a href=\"#przyklady/tekst-w-html\">Tekst z formularza lub bazy w HTML</a>.</p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Otwórz <code>szukaj.php</code>, wpisz „robot” i kliknij Szukaj.</li><li>Zmień nazwę pola z <code>q</code> na <code>fraza</code> zarówno w HTML, jak i w PHP.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> W adresie widać <code>?fraza=robot</code>, a pod formularzem „Szukasz: robot”. Pierwsze otwarcie nie wyświetla pustego komunikatu.</p>",
        "quiz": [
          {
            "prompt": "Atrybut HTML wskazujący klucz w <code>$_GET</code> to",
            "options": [
              "<code>name</code>",
              "<code>id</code>",
              "<code>type</code>."
            ],
            "answer": 0
          },
          {
            "prompt": "Który sposób pasuje do filtra, który można zapisać jako adres?",
            "options": [
              "<code>POST</code>",
              "<code>GET</code>."
            ],
            "answer": 1
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Zmień nazwy pola i klucza na <code>temat</code>. Adres z <code>?temat=robot</code> ma dać <code>Szukasz: robot</code>.",
            "files": [
              {
                "name": "szukaj.php",
                "content": "<?php\n$dane = $_GET['q'] ?? '';\n$q = is_string($dane) ? trim($dane) : '';\n?>\n<form method=\"get\">\n    <label for=\"szukaj\">Szukana nazwa</label>\n    <input id=\"szukaj\" name=\"q\" value=\"<?= htmlspecialchars($q) ?>\">\n    <button type=\"submit\">Szukaj</button>\n</form>\n<?php if ($q !== ''): ?>\n    <p>Szukasz: <?= htmlspecialchars($q) ?></p>\n<?php endif; ?>\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Napraw skrypt, w którym <code>name=&quot;q&quot;</code>, a PHP czyta <code>$_POST[&#39;szukaj&#39;]</code>. Po wysłaniu <code>druk</code> powinien się pojawić napis <code>Szukasz: druk</code>. Pierwsze wejście nie pokazuje komunikatu.",
            "files": [
              {
                "name": "szukaj.php",
                "content": "<form method=\"get\">\n    <label>Szukaj <input name=\"q\"></label>\n    <button>Szukaj</button>\n</form>\n<?php\n$fraza = $_POST['szukaj'] ?? '';\nif (is_string($fraza) && trim($fraza) !== '') {\n    echo '<p>Szukasz: ' . htmlspecialchars(trim($fraza)) . '</p>';\n}\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Dodaj do formularza drugi parametr <code>poziom</code>. Wyświetl dwa podane filtry w osobnych akapitach i zachowaj ich wartości w polach. Sprawdź adresy z <code>?q=robot&amp;poziom=2</code> i <code>?q=robot</code>, a także wejście bez parametrów.",
            "files": [
              {
                "name": "szukaj.php",
                "content": "<?php\n$dane = $_GET['q'] ?? '';\n$q = is_string($dane) ? trim($dane) : '';\n?>\n<form method=\"get\">\n    <label for=\"szukaj\">Szukana nazwa</label>\n    <input id=\"szukaj\" name=\"q\" value=\"<?= htmlspecialchars($q) ?>\">\n    <button type=\"submit\">Szukaj</button>\n</form>\n<?php if ($q !== ''): ?>\n    <p>Szukasz: <?= htmlspecialchars($q) ?></p>\n<?php endif; ?>\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "szukaj.php",
            "content": "<?php\n$dane = $_GET['q'] ?? '';\n$q = is_string($dane) ? trim($dane) : '';\n?>\n<form method=\"get\">\n    <label for=\"szukaj\">Szukana nazwa</label>\n    <input id=\"szukaj\" name=\"q\" value=\"<?= htmlspecialchars($q) ?>\">\n    <button type=\"submit\">Szukaj</button>\n</form>\n<?php if ($q !== ''): ?>\n    <p>Szukasz: <?= htmlspecialchars($q) ?></p>\n<?php endif; ?>\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php",
        "extra": false
      },
      {
        "id": 9,
        "group": "Formularze",
        "title": "Formularz POST",
        "overview": "<p><strong>Cel:</strong> Odczytasz formularz POST po kliknięciu przycisku.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Ustaw <code>method=\"post\"</code>. Pole <code>name=\"grupa\"</code> znajdziesz w <code>$_POST['grupa']</code>.</li><li><code>REQUEST_METHOD</code> odróżnia pierwsze otwarcie strony od przesłania formularza. POST sam w sobie nie zapisuje nic do bazy.</li></ol><h3>Przykład · zgloszenie.php</h3><pre><code class=\"language-php\">&lt;?php\n$wyslano = ($_SERVER[&#39;REQUEST_METHOD&#39;] ?? &#39;&#39;) === &#39;POST&#39;;\n$surowaNazwa = $_POST[&#39;grupa&#39;] ?? &#39;&#39;;\n$grupa = is_string($surowaNazwa) ? trim($surowaNazwa) : &#39;&#39;;\n?&gt;\n&lt;form method=&quot;post&quot;&gt;\n    &lt;label for=&quot;grupa&quot;&gt;Nazwa grupy&lt;/label&gt;\n    &lt;input id=&quot;grupa&quot; name=&quot;grupa&quot; required&gt;\n    &lt;button type=&quot;submit&quot;&gt;Wyślij&lt;/button&gt;\n&lt;/form&gt;\n&lt;?php if ($wyslano &amp;&amp; $grupa !== &#39;&#39;): ?&gt;\n    &lt;p&gt;Zgłoszona grupa: &lt;?= htmlspecialchars($grupa) ?&gt;&lt;/p&gt;\n&lt;?php elseif ($wyslano): ?&gt;\n    &lt;p&gt;Podaj nazwę grupy.&lt;/p&gt;\n&lt;?php endif; ?&gt;\n</code></pre><p class=\"note\"><strong>Na tej lekcji ćwiczysz formularz.</strong> Zostaw gotowe <code>htmlspecialchars()</code> przy wypisywaniu wpisanego tekstu. Dzięki temu przeglądarka pokaże go jako tekst. Rozwinięcie: <a href=\"#przyklady/tekst-w-html\">Tekst z formularza lub bazy w HTML</a>.</p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Otwórz <code>zgloszenie.php</code> i wyślij nazwę 4ip.</li><li>Dodaj do potwierdzenia słowa „Dziękujemy za zgłoszenie”. Przetestuj także grupę złożoną ze spacji.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Przy 4ip dostajesz potwierdzenie. Same spacje dają prośbę o poprawną nazwę. Nazwy grupy nie ma w adresie.</p>",
        "quiz": [
          {
            "prompt": "Skąd odczytasz pole <code>name=&quot;grupa&quot;</code> wysłane przez <code>POST</code>?",
            "options": [
              "<code>$_SERVER[&#39;grupa&#39;]</code>",
              "<code>$_POST[&#39;grupa&#39;]</code>",
              "<code>$_GET[&#39;grupa&#39;]</code>."
            ],
            "answer": 1
          },
          {
            "prompt": "Kiedy pojawi się w przykładzie komunikat <code>Podaj nazwę grupy.</code>?",
            "options": [
              "Przy każdym wejściu",
              "Po podaniu prawidłowej nazwy",
              "Po wysłaniu nazwy pustej po usunięciu spacji."
            ],
            "answer": 2
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Zmień komunikat na <code>Zgłoszenie: 4ip</code>, gdzie <code>4ip</code> pochodzi z pola.",
            "files": [
              {
                "name": "zgloszenie.php",
                "content": "<?php\n$wyslano = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';\n$surowaNazwa = $_POST['grupa'] ?? '';\n$grupa = is_string($surowaNazwa) ? trim($surowaNazwa) : '';\n?>\n<form method=\"post\">\n    <label for=\"grupa\">Nazwa grupy</label>\n    <input id=\"grupa\" name=\"grupa\" required>\n    <button type=\"submit\">Wyślij</button>\n</form>\n<?php if ($wyslano && $grupa !== ''): ?>\n    <p>Zgłoszona grupa: <?= htmlspecialchars($grupa) ?></p>\n<?php elseif ($wyslano): ?>\n    <p>Podaj nazwę grupy.</p>\n<?php endif; ?>\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Popraw skrypt, który zawsze pokazuje <code>Podaj nazwę grupy.</code> przy pierwszym otwarciu. Przy pierwszym wejściu komunikat ma się nie pojawić. Spacje mają dać błąd, a <code>4ip</code> potwierdzenie.",
            "files": [
              {
                "name": "zgloszenie.php",
                "content": "<form method=\"post\">\n    <label>Grupa <input name=\"grupa\"></label>\n    <button>Wyślij</button>\n</form>\n<?php\n$dane = $_POST['grupa'] ?? '';\n$grupa = is_string($dane) ? trim($dane) : '';\n$tekst = $grupa === '' ? 'Podaj nazwę grupy.' : 'Zgłoszenie: ' . $grupa;\necho '<p>' . htmlspecialchars($tekst) . '</p>';\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Dodaj pole <code>opiekun</code>. Po wysłaniu pokaż grupę i opiekuna wyłącznie wtedy, gdy oba pola po <code>trim</code> mają treść. Dla samych spacji w jednym polu pokaż wspólny komunikat: <code>Uzupełnij oba pola.</code>.",
            "files": [
              {
                "name": "zgloszenie.php",
                "content": "<?php\n$wyslano = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';\n$surowaNazwa = $_POST['grupa'] ?? '';\n$grupa = is_string($surowaNazwa) ? trim($surowaNazwa) : '';\n?>\n<form method=\"post\">\n    <label for=\"grupa\">Nazwa grupy</label>\n    <input id=\"grupa\" name=\"grupa\" required>\n    <button type=\"submit\">Wyślij</button>\n</form>\n<?php if ($wyslano && $grupa !== ''): ?>\n    <p>Zgłoszona grupa: <?= htmlspecialchars($grupa) ?></p>\n<?php elseif ($wyslano): ?>\n    <p>Podaj nazwę grupy.</p>\n<?php endif; ?>\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "zgloszenie.php",
            "content": "<?php\n$wyslano = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';\n$surowaNazwa = $_POST['grupa'] ?? '';\n$grupa = is_string($surowaNazwa) ? trim($surowaNazwa) : '';\n?>\n<form method=\"post\">\n    <label for=\"grupa\">Nazwa grupy</label>\n    <input id=\"grupa\" name=\"grupa\" required>\n    <button type=\"submit\">Wyślij</button>\n</form>\n<?php if ($wyslano && $grupa !== ''): ?>\n    <p>Zgłoszona grupa: <?= htmlspecialchars($grupa) ?></p>\n<?php elseif ($wyslano): ?>\n    <p>Podaj nazwę grupy.</p>\n<?php endif; ?>\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php",
        "extra": false
      },
      {
        "id": 10,
        "group": "Formularze",
        "title": "Walidacja danych z formularza",
        "overview": "<p><strong>Cel:</strong> Odrzucisz liczbę spoza podanego zakresu po stronie PHP.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li><strong>Sprawdź dane w PHP.</strong> Ograniczenia pola w HTML pomagają użytkownikowi, ale nie zastępują sprawdzenia na serwerze. Walidacja mówi, czy wartość spełnia reguły zadania.</li><li><strong>Najpierw liczba, potem zakres.</strong> <code>INPUT_POST</code> wskazuje dane formularza POST, <code>&#39;miejsca&#39;</code> to nazwa pola, a <code>FILTER_VALIDATE_INT</code> sprawdza liczbę całkowitą. Opcje <code>min_range</code> i <code>max_range</code> włączają także kontrolę zakresu. W przykładzie przechodzą również jego końce: 1 i 5.</li><li><strong>Nie myl braku danych z zerem.</strong> <code>null</code> oznacza brak pola, a <code>false</code> wartość odrzuconą przez filtr, np. tekst lub liczbę spoza zakresu. Sprawdzaj je przez <code>===</code>, bo wtedy <code>0</code> nie jest tym samym co <code>false</code>. Jeśli zadanie dopuszcza 0, liczba ta przejdzie po ustawieniu dolnej granicy na 0.</li></ol><h3>Przykład · walidacja.php</h3><pre><code class=\"language-php\">&lt;?php\nif (($_SERVER[&#39;REQUEST_METHOD&#39;] ?? &#39;&#39;) === &#39;POST&#39;) {\n    $miejsca = filter_input(\n        INPUT_POST,\n        &#39;miejsca&#39;,\n        FILTER_VALIDATE_INT,\n        [&#39;options&#39; =&gt; [&#39;min_range&#39; =&gt; 1, &#39;max_range&#39; =&gt; 5]]\n    );\n\n    if ($miejsca === null || $miejsca === false) {\n        echo &#39;Podaj liczbę całkowitą od 1 do 5.&#39;;\n    } else {\n        echo &#39;Zgłoszone miejsca: &#39; . $miejsca;\n    }\n}\n?&gt;\n&lt;form method=&quot;post&quot;&gt;\n    &lt;label for=&quot;miejsca&quot;&gt;Liczba miejsc (1–5)&lt;/label&gt;\n    &lt;input id=&quot;miejsca&quot; name=&quot;miejsca&quot;&gt;\n    &lt;button type=&quot;submit&quot;&gt;Sprawdź&lt;/button&gt;\n&lt;/form&gt;\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Uruchom kompletny przykład <code>walidacja.php</code> i wysyłaj kolejne wartości.</li><li>Zmień zakres z 1–5 na 1–7. Zaktualizuj także opis i komunikat błędu.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> 1 i 7 przechodzą. 0, 8, pusta wartość i tekst dają komunikat o błędzie.</p>",
        "quiz": [
          {
            "prompt": "Który przypadek przechodzi walidację z przykładu?",
            "options": [
              "<code>0</code>",
              "<code>5</code>",
              "<code>5.5</code>."
            ],
            "answer": 1
          },
          {
            "prompt": "Co sprawdza typ i przedział liczby po stronie serwera?",
            "options": [
              "<code>FILTER_VALIDATE_INT</code> z opcjami",
              "<code>echo</code>",
              "<code>trim()</code>."
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Zmień limit na 8. Sprawdź, czy 8 i 1 przechodzą, a 9 daje błąd.",
            "files": [
              {
                "name": "walidacja.php",
                "content": "<?php\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $miejsca = filter_input(\n        INPUT_POST,\n        'miejsca',\n        FILTER_VALIDATE_INT,\n        ['options' => ['min_range' => 1, 'max_range' => 5]]\n    );\n\n    if ($miejsca === null || $miejsca === false) {\n        echo 'Podaj liczbę całkowitą od 1 do 5.';\n    } else {\n        echo 'Zgłoszone miejsca: ' . $miejsca;\n    }\n}\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "W formularzu dopuszczającym zakres 0–5 popraw kontrolę <code>if (!$miejsca)</code>, żeby 0 zostało przyjęte. Wysyłka pustego pola ma nadal dawać błąd.",
            "files": [
              {
                "name": "walidacja.php",
                "content": "<form method=\"post\">\n    <label>Miejsca <input name=\"miejsca\"></label>\n    <button>Sprawdź</button>\n</form>\n<?php\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $miejsca = filter_input(INPUT_POST, 'miejsca', FILTER_VALIDATE_INT,\n        ['options' => ['min_range' => 0, 'max_range' => 5]]);\n    if (!$miejsca) {\n        echo '<p>Podaj liczbę od 0 do 5.</p>';\n    } else {\n        echo '<p>Miejsca: ' . $miejsca . '</p>';\n    }\n}\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Sprawdź pole tekstowe <code>grupa</code> i liczbę <code>miejsca</code>. Puste pole lub same spacje dają błąd nazwy. Liczba poza zakresem 1–5 daje błąd liczby. Gdy oba pola są błędne, pokaż oba komunikaty. Przetestuj pary <code>4ip/1</code>, <code>spacje/2</code>, <code>4ip/6</code> oraz <code>spacje/abc</code>.",
            "files": [
              {
                "name": "walidacja.php",
                "content": "<?php\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $miejsca = filter_input(\n        INPUT_POST,\n        'miejsca',\n        FILTER_VALIDATE_INT,\n        ['options' => ['min_range' => 1, 'max_range' => 5]]\n    );\n\n    if ($miejsca === null || $miejsca === false) {\n        echo 'Podaj liczbę całkowitą od 1 do 5.';\n    } else {\n        echo 'Zgłoszone miejsca: ' . $miejsca;\n    }\n}\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "walidacja.php",
            "content": "<?php\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $miejsca = filter_input(\n        INPUT_POST,\n        'miejsca',\n        FILTER_VALIDATE_INT,\n        ['options' => ['min_range' => 1, 'max_range' => 5]]\n    );\n\n    if ($miejsca === null || $miejsca === false) {\n        echo 'Podaj liczbę całkowitą od 1 do 5.';\n    } else {\n        echo 'Zgłoszone miejsca: ' . $miejsca;\n    }\n}\n?>\n<form method=\"post\">\n    <label for=\"miejsca\">Liczba miejsc (1–5)</label>\n    <input id=\"miejsca\" name=\"miejsca\">\n    <button type=\"submit\">Sprawdź</button>\n</form>\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php",
        "extra": true
      }
    ]
  },
  {
    "name": "PHP i bazy danych",
    "lessons": [
      {
        "id": 11,
        "group": "PHP i bazy danych",
        "title": "Import SQL i połączenie z bazą",
        "overview": "<p><strong>Cel:</strong> Zaimportujesz bazę i połączysz z nią skrypt proceduralnie.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Uruchom Apache i MySQL w XAMPP. W phpMyAdmin utwórz bazę <code>pracownia_php</code>, wybierz ją i zaimportuj <code>pracownia_php.sql</code>. Plik SQL znajdziesz w materiałach kursu.</li><li><code>mysqli_connect(adres, użytkownik, hasło, baza)</code> otwiera połączenie. W lokalnym XAMPP zwykle jest to <code>localhost</code>, <code>root</code> i puste hasło. Wpisz własne dane, jeśli pracujesz na szkolnym serwerze.</li><li><code>mysqli_set_charset($db, &#39;utf8mb4&#39;)</code> ustawia kodowanie połączenia, a <code>mysqli_close($db)</code> je zamyka. Wszystko jest w jednym pliku.</li></ol><h3>Przykład · sprawdz_baze.php</h3><pre><code class=\"language-php\">&lt;?php\n$db = mysqli_connect(&#39;localhost&#39;, &#39;root&#39;, &#39;&#39;, &#39;pracownia_php&#39;);\nmysqli_set_charset($db, &#39;utf8mb4&#39;);\n\necho &#39;Połączenie działa&#39;;\nmysqli_close($db);\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Zapisz <code>sprawdz_baze.php</code> i otwórz go przez <code>localhost</code>.</li><li>Sprawdź w phpMyAdmin, czy baza zawiera tabelę <code>warsztaty</code>. Jeśli wystąpi błąd, sprawdź nazwę bazy, adres, dane konta i czy działa MySQL.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Strona pokazuje „Połączenie działa”.</p>",
        "quiz": [
          {
            "prompt": "Czy samo uruchomienie Apache wystarczy do odczytu danych z lokalnej bazy w tym ćwiczeniu?",
            "options": [
              "Tak",
              "Nie."
            ],
            "answer": 1
          },
          {
            "prompt": "Co ustawia <code>mysqli_set_charset</code>?",
            "options": [
              "Kodowanie połączenia",
              "Nazwę tabeli",
              "Hasło do panelu."
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Wpisz właściwą nazwę bazy w czwartym argumencie <code>mysqli_connect</code>.",
            "files": [
              {
                "name": "sprawdz_baze.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', '');\nmysqli_set_charset($db, 'utf8mb4');\n\necho 'Połączenie działa';\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Popraw nazwę bazy <code>pracownia</code> na tę przygotowaną w phpMyAdmin. Sprawdź efekt z błędną i z poprawną nazwą.",
            "files": [
              {
                "name": "sprawdz_baze.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia');\nmysqli_set_charset($db, 'utf8mb4');\n\necho 'Połączenie działa';\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Wykonaj <code>SELECT 1 AS stan</code> przez <code>mysqli_query()</code>. Odczytaj wartość przez <code>mysqli_fetch_assoc()</code> i wypisz „Stan: 1”.",
            "files": [
              {
                "name": "stan_bazy.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n// Tu wykonaj SELECT i wypisz wynik.\nmysqli_close($db);\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "sprawdz_baze.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\necho 'Połączenie działa';\nmysqli_close($db);\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-6-polaczenie-z-mysql",
        "extra": false
      },
      {
        "id": 12,
        "group": "PHP i bazy danych",
        "title": "SELECT i generowanie listy wyników",
        "overview": "<p><strong>Cel:</strong> Pobierzesz rekordy i pokażesz je jako listę lub tabelę.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Najpierw wykonaj SELECT w phpMyAdmin. To samo zapytanie przekaż do <code>mysqli_query()</code> i zapisz wynik, np. w <code>$wynik</code>.</li><li><code>mysqli_fetch_assoc()</code> w pętli <code>while</code> pobiera po jednym rekordzie. <code>$wiersz['tytul']</code> odczytuje kolumnę z rekordu.</li><li>Nagłówki tabeli i znacznik <code>&lt;tbody&gt;</code> wypisz raz. Każdy obrót pętli ma utworzyć jeden <code>&lt;tr&gt;</code>. W liście odpowiednikiem wiersza jest <code>&lt;li&gt;</code>.</li></ol><p>Na INF.03 zacznij od <code>mysqli_fetch_assoc($wynik)</code> i kluczy takich jak <code>$wiersz[&#39;tytul&#39;]</code>. Pozostałe sposoby porównasz w <a href=\"#lekcja-17/teoria\">lekcji 17: Odczyt rekordów</a>.</p><h3>Przykład · tabela_warsztatow.php</h3><pre><code class=\"language-php\">&lt;?php\n$db = mysqli_connect(&#39;localhost&#39;, &#39;root&#39;, &#39;&#39;, &#39;pracownia_php&#39;);\nmysqli_set_charset($db, &#39;utf8mb4&#39;);\n\n$sql = &#39;SELECT tytul, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY miejsca DESC, tytul ASC&#39;;\n$wynik = mysqli_query($db, $sql);\n?&gt;\n&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;pl&quot;&gt;\n&lt;head&gt;\n    &lt;meta charset=&quot;UTF-8&quot;&gt;\n    &lt;title&gt;Wolne miejsca&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n&lt;h1&gt;Aktywne warsztaty&lt;/h1&gt;\n&lt;table&gt;\n    &lt;caption&gt;Liczba miejsc według warsztatu&lt;/caption&gt;\n    &lt;thead&gt;\n        &lt;tr&gt;\n            &lt;th scope=&quot;col&quot;&gt;Warsztat&lt;/th&gt;\n            &lt;th scope=&quot;col&quot;&gt;Miejsca&lt;/th&gt;\n        &lt;/tr&gt;\n    &lt;/thead&gt;\n    &lt;tbody&gt;\n        &lt;?php\n        while ($wiersz = mysqli_fetch_assoc($wynik)) {\n            echo &#39;&lt;tr&gt;&#39;;\n            echo &#39;&lt;td&gt;&#39; . htmlspecialchars($wiersz[&#39;tytul&#39;]) . &#39;&lt;/td&gt;&#39;;\n            echo &#39;&lt;td&gt;&#39; . $wiersz[&#39;miejsca&#39;] . &#39;&lt;/td&gt;&#39;;\n            echo &#39;&lt;/tr&gt;&#39;;\n        }\n        ?&gt;\n    &lt;/tbody&gt;\n&lt;/table&gt;\n&lt;?php if (mysqli_num_rows($wynik) === 0): ?&gt;\n    &lt;p&gt;Brak aktywnych warsztatów.&lt;/p&gt;\n&lt;?php endif; ?&gt;\n&lt;/body&gt;\n&lt;/html&gt;\n&lt;?php\nmysqli_free_result($wynik);\nmysqli_close($db);\n</code></pre><p>W Laboratorium jest też wariant listy. Zobacz, co zmienia się w HTML, a co w PHP pozostaje takie samo. <a href=\"https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/prezentacja-danych-w-postaci-listy-i-tabeli\">GitBook: lista a tabela</a>.</p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Po lekcji 11 uruchom <code>tabela_warsztatow.php</code>. Porównaj ją z <code>lista.php</code>.</li><li>Zmień sortowanie na rosnące według liczby miejsc. Jeśli liczby są równe, posortuj po tytule.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Pojawiają się trzy aktywne warsztaty: po zmianie kolejno Lutowanie podstawowe (8), Modelowanie 3D (10), Robot mobilny (12).</p>",
        "quiz": [
          {
            "prompt": "Co zawiera <code>$wiersz[&#39;tytul&#39;]</code>?",
            "options": [
              "Nazwę bazy",
              "Tytuł jednego warsztatu",
              "Wszystkie tytuły."
            ],
            "answer": 1
          },
          {
            "prompt": "Za podaną kolejność rekordów odpowiada",
            "options": [
              "<code>ORDER BY</code>",
              "<code>mysqli_close</code>",
              "<code>&lt;ul&gt;</code>."
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Wyświetl na liście tylko tytuły aktywnych warsztatów w kolejności rosnącego <code>id</code>. Oczekuj kolejno <code>Robot mobilny</code>, <code>Modelowanie 3D</code> i <code>Lutowanie podstawowe</code>.",
            "files": [
              {
                "name": "lista.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY tytul';\n$wynik = mysqli_query($db, $sql);\n\nif (mysqli_num_rows($wynik) === 0) {\n    echo '<p>Brak warsztatów.</p>';\n} else {\n    echo '<ul>';\n    while ($wiersz = mysqli_fetch_assoc($wynik)) {\n        $tytul = htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8');\n        echo '<li>' . $tytul . ' — ' . $wiersz['miejsca'] . '</li>';\n    }\n    echo '</ul>';\n}\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Dodaj w zapytaniu alias <code>tytul AS nazwa</code>. Popraw pętlę czytającą <code>$wiersz[&#39;tytul&#39;]</code>. Po poprawce wszystkie tytuły powinny znów być widoczne.",
            "files": [
              {
                "name": "lista.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul AS nazwa, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY tytul';\n$wynik = mysqli_query($db, $sql);\n\nif (mysqli_num_rows($wynik) === 0) {\n    echo '<p>Brak warsztatów.</p>';\n} else {\n    echo '<ul>';\n    while ($wiersz = mysqli_fetch_assoc($wynik)) {\n        $tytul = htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8');\n        echo '<li>' . $tytul . ' — ' . $wiersz['miejsca'] . '</li>';\n    }\n    echo '</ul>';\n}\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Zastąp listę tabelą z kolumnami <code>Warsztat</code> i <code>Miejsca</code>. Sortuj od największej liczby miejsc. Wynik ma zawierać kolejno 12, 10 i 8 w drugiej kolumnie. Przy pustym wyniku pokaż komunikat poza tabelą.",
            "files": [
              {
                "name": "lista.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY tytul';\n$wynik = mysqli_query($db, $sql);\n\nif (mysqli_num_rows($wynik) === 0) {\n    echo '<p>Brak warsztatów.</p>';\n} else {\n    echo '<ul>';\n    while ($wiersz = mysqli_fetch_assoc($wynik)) {\n        $tytul = htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8');\n        echo '<li>' . $tytul . ' — ' . $wiersz['miejsca'] . '</li>';\n    }\n    echo '</ul>';\n}\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "tabela_warsztatow.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY miejsca DESC, tytul ASC';\n$wynik = mysqli_query($db, $sql);\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Wolne miejsca</title>\n</head>\n<body>\n<h1>Aktywne warsztaty</h1>\n<table>\n    <caption>Liczba miejsc według warsztatu</caption>\n    <thead>\n        <tr>\n            <th scope=\"col\">Warsztat</th>\n            <th scope=\"col\">Miejsca</th>\n        </tr>\n    </thead>\n    <tbody>\n        <?php\n        while ($wiersz = mysqli_fetch_assoc($wynik)) {\n            echo '<tr>';\n            echo '<td>' . htmlspecialchars($wiersz['tytul']) . '</td>';\n            echo '<td>' . $wiersz['miejsca'] . '</td>';\n            echo '</tr>';\n        }\n        ?>\n    </tbody>\n</table>\n<?php if (mysqli_num_rows($wynik) === 0): ?>\n    <p>Brak aktywnych warsztatów.</p>\n<?php endif; ?>\n</body>\n</html>\n<?php\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
          },
          {
            "name": "lista.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca\n        FROM warsztaty\n        WHERE aktywny = 1\n        ORDER BY tytul';\n$wynik = mysqli_query($db, $sql);\n\nif (mysqli_num_rows($wynik) === 0) {\n    echo '<p>Brak warsztatów.</p>';\n} else {\n    echo '<ul>';\n    while ($wiersz = mysqli_fetch_assoc($wynik)) {\n        $tytul = htmlspecialchars($wiersz['tytul'], ENT_QUOTES, 'UTF-8');\n        echo '<li>' . $tytul . ' — ' . $wiersz['miejsca'] . '</li>';\n    }\n    echo '</ul>';\n}\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-7-wysylanie-zapytan-sql-do-bazy-danych",
        "extra": false
      },
      {
        "id": 13,
        "group": "PHP i bazy danych",
        "title": "Filtrowanie warsztatów formularzem GET",
        "overview": "<p><strong>Cel:</strong> Przefiltrujesz wyniki SELECT na podstawie formularza GET.</p>",
        "theory": "<h3>Zacznij od formularza</h3><p>W polu o nazwie <code>kategoria</code> uczeń wybiera „Projektowanie”. Opcja ma <code>value=&quot;2&quot;</code>, więc formularz w trybie GET przesyła <code>?kategoria=2</code> w adresie. Do PHP trafia wartość 2, nie napis „Projektowanie”.</p><p>Zapis <code>$_GET[&#39;kategoria&#39;] ?? null</code> tylko pobiera to, co przyszło, lub daje <code>null</code>, gdy pola nie ma. Dla <code>?kategoria=2</code> jest to tekst <code>&#39;2&#39;</code>. Sam odczyt nie sprawdza, czy dane są liczbą, i nie należy używać ich w takiej postaci w zapytaniu SQL.</p><h3>Rozłóżmy tę linijkę na części</h3><p><code>$id = filter_input(INPUT_GET, &#39;kategoria&#39;, FILTER_VALIDATE_INT);</code></p><ol><li><strong><code>filter_input()</code> odczytuje i sprawdza dane.</strong> W nawiasie podajemy trzy informacje o polu i regule sprawdzania.</li><li><strong><code>INPUT_GET</code> wskazuje źródło.</strong> PHP ma odczytać parametr z adresu przekazany metodą GET. To stała PHP, nie tekst w cudzysłowie.</li><li><strong><code>&#39;kategoria&#39;</code> wskazuje pole.</strong> Nazwa musi być taka sama jak w <code>name=&quot;kategoria&quot;</code> w formularzu.</li><li><strong><code>FILTER_VALIDATE_INT</code> określa regułę.</strong> Przyjmij tylko pojedynczą wartość zdatną do odczytania jako liczba całkowita. Tablica, ułamek i zwykły tekst zostaną odrzucone.</li><li><strong><code>$id =</code> zapisuje wynik.</strong> Znak <code>=</code> to przypisanie. Wynik po prawej trafia do zmiennej <code>$id</code>; nie zawsze jest liczbą.</li></ol><h3>Co może trafić do zmiennej $id?</h3><table><caption>Wynik wywołania filtra (gdy je wykonamy)</caption><thead><tr><th scope=\"col\">Dane</th><th scope=\"col\">Wynik</th><th scope=\"col\">Dlaczego?</th></tr></thead><tbody><tr><td><code>?kategoria=2</code></td><td><code>2</code></td><td>Poprawna liczba całkowita, już nie tekst.</td></tr><tr><td><code>Brak parametru</code></td><td><code>null</code></td><td>Pole nie zostało przesłane.</td></tr><tr><td><code>?kategoria=abc lub ?kategoria=2.5</code></td><td><code>false</code></td><td>Przesłana wartość nie jest liczbą całkowitą.</td></tr><tr><td><code>?kategoria= (puste pole) lub tablica</code></td><td><code>false</code></td><td>Pole jest obecne, ale nie zawiera pojedynczej liczby całkowitej.</td></tr><tr><td><code>?kategoria=0</code></td><td><code>0</code></td><td>To liczba całkowita, lecz dalszy warunek tego zadania ją odrzuci.</td></tr></tbody></table><h3>Dopiero teraz zbuduj zapytanie</h3><ol><li><strong>Brak wyboru to nie błąd.</strong> Przy pierwszym wejściu <code>isset($_GET[&#39;kategoria&#39;])</code> jest fałszem. Program pomija blok filtrowania i pokazuje wszystkie aktywne warsztaty.</li><li><strong>Najpierw odrzuć błędny wybór.</strong> <code>$id === false || $id === null || $id &lt; 1</code> czytamy: „niepoprawna wartość, brak wartości lub liczba mniejsza od 1”. Operator <code>||</code> oznacza „lub”. Porównanie <code>===</code> sprawdza wartość i typ, dlatego nie pomyli liczby 0 z <code>false</code>.</li><li><strong>Sprawdź regułę zadania.</strong> Sam filtr nie wie, jakie kategorie istnieją. Ten skrypt wymaga dodatniego ID: <code>99</code> jest liczbą i da komunikat o braku rekordów. Jeśli zadanie dopuszcza wyłącznie opcje z listy (1, 2 i 3), sprawdź po walidacji <code>in_array($id, [1, 2, 3], true)</code>. Ostatnie <code>true</code> włącza sprawdzanie typów.</li><li><strong>Użyj sprawdzonej liczby.</strong> Dopisz <code>AND kategoria_id = …</code> przed <code>ORDER BY</code>. Zapis <code>.=</code> dopisuje tekst do <code>$sql</code>, a <code>.</code> łączy fragment warunku z identyfikatorem. W tym przykładzie do SQL trafia wyłącznie sprawdzona liczba całkowita. Danych tekstowych z formularza nie doklejaj do SQL: w przykładzie zapisu z lekcji 14 używamy parametru <code>?</code>.</li></ol><h3>Przykład · kategorie_warsztatow.php</h3><pre><code class=\"language-php\">&lt;form method=&quot;get&quot;&gt;\n    &lt;label&gt;Kategoria\n        &lt;select name=&quot;kategoria&quot;&gt;\n            &lt;option value=&quot;1&quot;&gt;Robotyka&lt;/option&gt;\n            &lt;option value=&quot;2&quot;&gt;Projektowanie&lt;/option&gt;\n            &lt;option value=&quot;3&quot;&gt;Elektronika&lt;/option&gt;\n        &lt;/select&gt;\n    &lt;/label&gt;\n    &lt;button&gt;Pokaż&lt;/button&gt;\n&lt;/form&gt;\n&lt;?php\n$db = mysqli_connect(&#39;localhost&#39;, &#39;root&#39;, &#39;&#39;, &#39;pracownia_php&#39;);\nmysqli_set_charset($db, &#39;utf8mb4&#39;);\n$sql = &quot;SELECT tytul, miejsca FROM warsztaty WHERE aktywny = 1&quot;;\nif (isset($_GET[&#39;kategoria&#39;])) {\n    $id = filter_input(INPUT_GET, &#39;kategoria&#39;, FILTER_VALIDATE_INT);\n    if ($id === false || $id === null || $id &lt; 1) {\n        exit(&#39;Nieprawidłowa kategoria.&#39;);\n    }\n    $sql .= &quot; AND kategoria_id = &quot; . $id;\n}\n$sql .= &quot; ORDER BY id&quot;;\n$wynik = mysqli_query($db, $sql);\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo &#39;&lt;p&gt;&#39; . htmlspecialchars($wiersz[&#39;tytul&#39;]) . &#39; — &#39; . $wiersz[&#39;miejsca&#39;] . &#39;&lt;/p&gt;&#39;;\n}\nif (mysqli_num_rows($wynik) === 0) {\n    echo &#39;Brak warsztatów w tej kategorii.&#39;;\n}\nmysqli_close($db);\n</code></pre><p>Inny wariant egzaminacyjny: <a href=\"https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-dynamiczna-lista-odnosniki-get-i-obrazy-z-bazy-danych\">GitBook: link z ID do strony szczegółów</a>.</p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Otwórz <code>kategorie_warsztatow.php</code>. Sprawdź pierwsze wejście i wybierz „Projektowanie”.</li><li>Dodaj opcję resetu jako odnośnik do tego samego pliku bez parametrów. Sprawdź jeszcze <code>?kategoria=abc</code>.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Pierwsze wejście i reset pokazują trzy pozycje; Projektowanie daje „Modelowanie 3D”; tekst zamiast ID daje komunikat błędu.</p>",
        "quiz": [
          {
            "prompt": "Która tablica zawiera wartość z formularza GET?",
            "options": [
              "$_GET",
              "$_POST"
            ],
            "answer": 0
          },
          {
            "prompt": "Co ogranicza rekordy do wybranej kategorii?",
            "options": [
              "WHERE",
              "ORDER BY"
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Uzupełnij nazwę pola w select tak, aby PHP odebrał wybór.",
            "files": [
              {
                "name": "kategorie_warsztatow.php",
                "content": "<form method=\"get\">\n    <label>Kategoria\n        <select name=\"\">\n            <option value=\"1\">Robotyka</option>\n            <option value=\"2\">Projektowanie</option>\n            <option value=\"3\">Elektronika</option>\n        </select>\n    </label>\n    <button>Pokaż</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = \"SELECT tytul, miejsca FROM warsztaty WHERE aktywny = 1\";\nif (isset($_GET['kategoria'])) {\n    $id = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);\n    if (!$id || $id < 1) {\n        exit('Nieprawidłowa kategoria.');\n    }\n    $sql .= \" AND kategoria_id = \" . $id;\n}\n$sql .= \" ORDER BY id\";\n$wynik = mysqli_query($db, $sql);\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo '<p>' . htmlspecialchars($wiersz['tytul']) . ' — ' . $wiersz['miejsca'] . '</p>';\n}\nif (mysqli_num_rows($wynik) == 0) {\n    echo 'Brak warsztatów w tej kategorii.';\n}\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Popraw nazwę kolumny w warunku filtra.",
            "files": [
              {
                "name": "kategorie_warsztatow.php",
                "content": "<form method=\"get\">\n    <label>Kategoria\n        <select name=\"kategoria\">\n            <option value=\"1\">Robotyka</option>\n            <option value=\"2\">Projektowanie</option>\n            <option value=\"3\">Elektronika</option>\n        </select>\n    </label>\n    <button>Pokaż</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = \"SELECT tytul, miejsca FROM warsztaty WHERE aktywny = 1\";\nif (isset($_GET['kategoria'])) {\n    $id = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);\n    if (!$id || $id < 1) {\n        exit('Nieprawidłowa kategoria.');\n    }\n    $sql .= \" AND id = \" . $id;\n}\n$sql .= \" ORDER BY id\";\n$wynik = mysqli_query($db, $sql);\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo '<p>' . htmlspecialchars($wiersz['tytul']) . ' — ' . $wiersz['miejsca'] . '</p>';\n}\nif (mysqli_num_rows($wynik) == 0) {\n    echo 'Brak warsztatów w tej kategorii.';\n}\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Dopisz komunikat dla pustego wyniku. Sprawdź kategorię 99.",
            "files": [
              {
                "name": "kategorie_warsztatow.php",
                "content": "<form method=\"get\">\n    <label>Kategoria\n        <select name=\"kategoria\">\n            <option value=\"1\">Robotyka</option>\n            <option value=\"2\">Projektowanie</option>\n            <option value=\"3\">Elektronika</option>\n        </select>\n    </label>\n    <button>Pokaż</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = \"SELECT tytul, miejsca FROM warsztaty WHERE aktywny = 1\";\nif (isset($_GET['kategoria'])) {\n    $id = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);\n    if (!$id || $id < 1) {\n        exit('Nieprawidłowa kategoria.');\n    }\n    $sql .= \" AND kategoria_id = \" . $id;\n}\n$sql .= \" ORDER BY id\";\n$wynik = mysqli_query($db, $sql);\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo '<p>' . htmlspecialchars($wiersz['tytul']) . ' — ' . $wiersz['miejsca'] . '</p>';\n}\n// Tutaj sprawdź liczbę rekordów.\nmysqli_close($db);\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "kategorie_warsztatow.php",
            "content": "<form method=\"get\">\n    <label>Kategoria\n        <select name=\"kategoria\">\n            <option value=\"1\">Robotyka</option>\n            <option value=\"2\">Projektowanie</option>\n            <option value=\"3\">Elektronika</option>\n        </select>\n    </label>\n    <button>Pokaż</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n$sql = \"SELECT tytul, miejsca FROM warsztaty WHERE aktywny = 1\";\nif (isset($_GET['kategoria'])) {\n    $id = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);\n    if ($id === false || $id === null || $id < 1) {\n        exit('Nieprawidłowa kategoria.');\n    }\n    $sql .= \" AND kategoria_id = \" . $id;\n}\n$sql .= \" ORDER BY id\";\n$wynik = mysqli_query($db, $sql);\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo '<p>' . htmlspecialchars($wiersz['tytul']) . ' — ' . $wiersz['miejsca'] . '</p>';\n}\nif (mysqli_num_rows($wynik) === 0) {\n    echo 'Brak warsztatów w tej kategorii.';\n}\nmysqli_close($db);\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-8-formularze-w-php/filtrowanie-danych-z-bazy-formularz-z-kryteriami",
        "extra": false
      },
      {
        "id": 14,
        "group": "PHP i bazy danych",
        "title": "Dodawanie jednego zgłoszenia przez POST",
        "overview": "<p><strong>Cel:</strong> Zapiszesz jedno zgłoszenie za pomocą INSERT.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>POST to dane formularza; INSERT zapisuje je do tabeli. Najpierw sprawdź, czy nazwa grupy nie jest pusta.</li><li>W SQL <code>?</code> zastępuje przyszłą wartość. <code>mysqli_stmt_bind_param()</code> przekazuje sprawdzoną nazwę grupy jako tekst (<code>s</code>), bez wklejania jej do SQL.</li><li>Komunikat na ekranie jest pomocny, ale zapis potwierdź w phpMyAdmin w tabeli <code>zgloszenia</code>.</li></ol><h3>Przykład · zapis_zgloszenia.php</h3><pre><code class=\"language-php\">&lt;form method=&quot;post&quot;&gt;\n    &lt;label&gt;Nazwa grupy &lt;input name=&quot;grupa&quot; maxlength=&quot;60&quot; required&gt;&lt;/label&gt;\n    &lt;button&gt;Zapisz na Modelowanie 3D&lt;/button&gt;\n&lt;/form&gt;\n&lt;?php\n$db = mysqli_connect(&#39;localhost&#39;, &#39;root&#39;, &#39;&#39;, &#39;pracownia_php&#39;);\nmysqli_set_charset($db, &#39;utf8mb4&#39;);\nif (isset($_POST[&#39;grupa&#39;]) &amp;&amp; is_string($_POST[&#39;grupa&#39;])) {\n    $grupa = trim($_POST[&#39;grupa&#39;]);\n    if ($grupa === &#39;&#39; || mb_strlen($grupa) &gt; 60) {\n        echo &#39;Wpisz nazwę grupy (1–60 znaków).&#39;;\n    } else {\n        $sql = &quot;INSERT INTO zgloszenia (warsztat_id, grupa, miejsca) VALUES (2, ?, 1)&quot;;\n        $polecenie = mysqli_prepare($db, $sql);\n        mysqli_stmt_bind_param($polecenie, &#39;s&#39;, $grupa);\n        mysqli_stmt_execute($polecenie);\n        mysqli_stmt_close($polecenie);\n        echo &#39;Zapisano grupę.&#39;;\n    }\n}\nmysqli_close($db);\n</code></pre><p>Na później: <a href=\"https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-10-modyfikacja-danych-w-mysql-insert-update-delete\">GitBook: UPDATE i DELETE</a>. Nie są potrzebne do wykonania tego ćwiczenia.</p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Zapisz <code>zapis_zgloszenia.php</code> w folderze projektu w <code>htdocs</code>. Wpisz nazwę „4ip” i kliknij raz.</li><li>Sprawdź zapis dla grupy z apostrofem, np. „Sekcja O'Connor”, oraz dla samych spacji. Nie odświeżaj odpowiedzi po POST: przeglądarka może ponowić żądanie.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Poprawne zgłoszenie daje nowy rekord; same spacje nie zapisują rekordu. Ćwicz wyłącznie na lokalnej bazie kursu.</p>",
        "quiz": [
          {
            "prompt": "Co tworzy nowy wiersz w tabeli?",
            "options": [
              "INSERT INTO",
              "SELECT"
            ],
            "answer": 0
          },
          {
            "prompt": "Co podstawiamy w miejsce znaku zapytania?",
            "options": [
              "Nazwę grupy",
              "Nazwę tabeli"
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Uzupełnij metodę formularza. Wyślij jedno zgłoszenie.",
            "files": [
              {
                "name": "zapis_zgloszenia.php",
                "content": "<form method=\"\">\n    <label>Nazwa grupy <input name=\"grupa\" maxlength=\"60\" required></label>\n    <button>Zapisz na Modelowanie 3D</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\nif (isset($_POST['grupa']) && is_string($_POST['grupa'])) {\n    $grupa = trim($_POST['grupa']);\n    if ($grupa == '' || mb_strlen($grupa) > 60) {\n        echo 'Wpisz nazwę grupy (1–60 znaków).';\n    } else {\n        $sql = \"INSERT INTO zgloszenia (warsztat_id, grupa, miejsca) VALUES (2, ?, 1)\";\n        $polecenie = mysqli_prepare($db, $sql);\n        mysqli_stmt_bind_param($polecenie, 's', $grupa);\n        mysqli_stmt_execute($polecenie);\n        echo 'Zapisano grupę.';\n    }\n}\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Napraw nazwę pola, aby wysłana grupa dotarła do skryptu.",
            "files": [
              {
                "name": "zapis_zgloszenia.php",
                "content": "<form method=\"post\">\n    <label>Nazwa grupy <input name=\"klasa\" maxlength=\"60\" required></label>\n    <button>Zapisz na Modelowanie 3D</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\nif (isset($_POST['grupa']) && is_string($_POST['grupa'])) {\n    $grupa = trim($_POST['grupa']);\n    if ($grupa == '' || mb_strlen($grupa) > 60) {\n        echo 'Wpisz nazwę grupy (1–60 znaków).';\n    } else {\n        $sql = \"INSERT INTO zgloszenia (warsztat_id, grupa, miejsca) VALUES (2, ?, 1)\";\n        $polecenie = mysqli_prepare($db, $sql);\n        mysqli_stmt_bind_param($polecenie, 's', $grupa);\n        mysqli_stmt_execute($polecenie);\n        echo 'Zapisano grupę.';\n    }\n}\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Zmień liczbę rezerwowanych miejsc na 2. Sprawdź nowy rekord w phpMyAdmin.",
            "files": [
              {
                "name": "zapis_zgloszenia.php",
                "content": "<form method=\"post\">\n    <label>Nazwa grupy <input name=\"grupa\" maxlength=\"60\" required></label>\n    <button>Zapisz na Modelowanie 3D</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\nif (isset($_POST['grupa']) && is_string($_POST['grupa'])) {\n    $grupa = trim($_POST['grupa']);\n    if ($grupa == '' || mb_strlen($grupa) > 60) {\n        echo 'Wpisz nazwę grupy (1–60 znaków).';\n    } else {\n        $sql = \"INSERT INTO zgloszenia (warsztat_id, grupa, miejsca) VALUES (2, ?, 1)\";\n        $polecenie = mysqli_prepare($db, $sql);\n        mysqli_stmt_bind_param($polecenie, 's', $grupa);\n        mysqli_stmt_execute($polecenie);\n        echo 'Zapisano grupę.';\n    }\n}\nmysqli_close($db);\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "zapis_zgloszenia.php",
            "content": "<form method=\"post\">\n    <label>Nazwa grupy <input name=\"grupa\" maxlength=\"60\" required></label>\n    <button>Zapisz na Modelowanie 3D</button>\n</form>\n<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\nif (isset($_POST['grupa']) && is_string($_POST['grupa'])) {\n    $grupa = trim($_POST['grupa']);\n    if ($grupa === '' || mb_strlen($grupa) > 60) {\n        echo 'Wpisz nazwę grupy (1–60 znaków).';\n    } else {\n        $sql = \"INSERT INTO zgloszenia (warsztat_id, grupa, miejsca) VALUES (2, ?, 1)\";\n        $polecenie = mysqli_prepare($db, $sql);\n        mysqli_stmt_bind_param($polecenie, 's', $grupa);\n        mysqli_stmt_execute($polecenie);\n        mysqli_stmt_close($polecenie);\n        echo 'Zapisano grupę.';\n    }\n}\nmysqli_close($db);\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/projekt-formularzy-przyklady/formularz-html-insert",
        "extra": false
      },
      {
        "id": 15,
        "group": "PHP i bazy danych",
        "title": "Debugowanie skryptów egzaminacyjnych",
        "overview": "<p><strong>Cel:</strong> Sprawdzisz trzy typowe przyczyny niedziałającego formularza.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Najpierw porównaj metodę formularza z <code>$_GET</code> lub <code>$_POST</code>. Następnie porównaj atrybut <code>name</code> z kluczem tablicy.</li><li>Potem sprawdź konsolę/log Apache lub komunikat PHP. Gdy błąd dotyczy SQL, przetestuj samo zapytanie w phpMyAdmin.</li></ol><h3>Przykład · diagnoza.php</h3><pre><code class=\"language-php\">&lt;?php\n$komunikat = &#39;&#39;;\nif (($_SERVER[&#39;REQUEST_METHOD&#39;] ?? &#39;&#39;) === &#39;POST&#39;) {\n    $grupa = $_POST[&#39;nazwa_grupy&#39;] ?? &#39;&#39;;\n    $komunikat = &#39;Zgłoszona grupa: &#39; . (is_string($grupa) ? $grupa : &#39;&#39;);\n}\n?&gt;\n&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;pl&quot;&gt;\n&lt;head&gt;\n    &lt;meta charset=&quot;UTF-8&quot;&gt;\n    &lt;title&gt;Napraw zgłoszenie&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Napraw zgłoszenie&lt;/h1&gt;\n    &lt;form method=&quot;post&quot;&gt;\n        &lt;label for=&quot;grupa&quot;&gt;Grupa&lt;/label&gt;\n        &lt;input id=&quot;grupa&quot; name=&quot;grupa&quot;&gt;\n        &lt;button type=&quot;submit&quot;&gt;Wyślij&lt;/button&gt;\n    &lt;/form&gt;\n    &lt;?php if ($komunikat !== &#39;&#39;): ?&gt;\n        &lt;p&gt;&lt;?= htmlspecialchars($komunikat, ENT_QUOTES, &#39;UTF-8&#39;) ?&gt;&lt;/p&gt;\n    &lt;?php endif; ?&gt;\n&lt;/body&gt;\n&lt;/html&gt;\n</code></pre>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Uruchom <code>diagnoza.php</code>. Uzupełnij pole i wyślij formularz.</li><li>Znajdź rozbieżność nazwy pola i klucza POST. Popraw jedno z tych miejsc i ponownie wyślij dane.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Komunikat zawiera wpisaną nazwę grupy, zamiast samego „Zgłoszona grupa:”.</p>",
        "quiz": [
          {
            "prompt": "Formularz ma <code>method=&quot;post&quot;</code> i <code>name=&quot;grupa&quot;</code>. Gdzie szukasz wartości?",
            "options": [
              "<code>$_GET[&#39;grupa&#39;]</code>",
              "<code>$_POST[&#39;grupa&#39;]</code>",
              "<code>$_POST[&#39;id&#39;]</code>."
            ],
            "answer": 1
          },
          {
            "prompt": "Kwerenda zwraca <code>tytul AS nazwa</code>. Którego klucza używa <code>mysqli_fetch_assoc</code> dla tej kolumny?",
            "options": [
              "<code>nazwa</code>",
              "<code>tytul</code>",
              "<code>tytul AS nazwa</code>."
            ],
            "answer": 0
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "W pliku startowym ustal zgodność pola formularza z kluczem w <code>$_POST</code>. Po wysłaniu <code>4ip</code> napis ma je zawierać.",
            "files": [
              {
                "name": "diagnoza.php",
                "content": "<?php\n$komunikat = '';\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $grupa = $_POST['nazwa_grupy'] ?? '';\n    $komunikat = 'Zgłoszona grupa: ' . (is_string($grupa) ? $grupa : '');\n}\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Napraw zgłoszenie</title>\n</head>\n<body>\n    <h1>Napraw zgłoszenie</h1>\n    <form method=\"post\">\n        <label for=\"grupa\">Grupa</label>\n        <input id=\"grupa\" name=\"grupa\">\n        <button type=\"submit\">Wyślij</button>\n    </form>\n    <?php if ($komunikat !== ''): ?>\n        <p><?= htmlspecialchars($komunikat, ENT_QUOTES, 'UTF-8') ?></p>\n    <?php endif; ?>\n</body>\n</html>\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Po poprawce klucza dodaj walidację typu i tekstu po <code>trim</code>. Na pierwszym wejściu komunikat ma się nie pojawić. Po wpisaniu <code>4ip</code> oczekuj potwierdzenia, a po wpisaniu spacji komunikatu o braku grupy.",
            "files": [
              {
                "name": "diagnoza.php",
                "content": "<?php\n$komunikat = '';\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $grupa = $_POST['nazwa_grupy'] ?? '';\n    $komunikat = 'Zgłoszona grupa: ' . (is_string($grupa) ? $grupa : '');\n}\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Napraw zgłoszenie</title>\n</head>\n<body>\n    <h1>Napraw zgłoszenie</h1>\n    <form method=\"post\">\n        <label for=\"grupa\">Grupa</label>\n        <input id=\"grupa\" name=\"grupa\">\n        <button type=\"submit\">Wyślij</button>\n    </form>\n    <?php if ($komunikat !== ''): ?>\n        <p><?= htmlspecialchars($komunikat, ENT_QUOTES, 'UTF-8') ?></p>\n    <?php endif; ?>\n</body>\n</html>\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Do poprawionego formularza dołącz wyświetlenie aktywnych warsztatów, korzystając z lekcji 12. Celowo ustaw w SQL alias <code>tytul AS nazwa</code>, następnie sprawdź, czy lista ma trzy wiersze na pierwszym wejściu. Następnie wyślij formularz z <code>4ip</code> i sprawdź komunikat obok listy.",
            "files": [
              {
                "name": "diagnoza_i_lista.php",
                "content": "<?php\n$komunikat = '';\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $grupa = $_POST['nazwa_grupy'] ?? '';\n    $komunikat = 'Zgłoszona grupa: ' . (is_string($grupa) ? $grupa : '');\n}\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Napraw zgłoszenie</title>\n</head>\n<body>\n    <h1>Napraw zgłoszenie</h1>\n    <form method=\"post\">\n        <label for=\"grupa\">Grupa</label>\n        <input id=\"grupa\" name=\"grupa\">\n        <button type=\"submit\">Wyślij</button>\n    </form>\n    <?php if ($komunikat !== ''): ?>\n        <p><?= htmlspecialchars($komunikat, ENT_QUOTES, 'UTF-8') ?></p>\n    <?php endif; ?>\n</body>\n</html>\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "diagnoza.php",
            "content": "<?php\n$komunikat = '';\nif (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {\n    $grupa = $_POST['nazwa_grupy'] ?? '';\n    $komunikat = 'Zgłoszona grupa: ' . (is_string($grupa) ? $grupa : '');\n}\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Napraw zgłoszenie</title>\n</head>\n<body>\n    <h1>Napraw zgłoszenie</h1>\n    <form method=\"post\">\n        <label for=\"grupa\">Grupa</label>\n        <input id=\"grupa\" name=\"grupa\">\n        <button type=\"submit\">Wyślij</button>\n    </form>\n    <?php if ($komunikat !== ''): ?>\n        <p><?= htmlspecialchars($komunikat, ENT_QUOTES, 'UTF-8') ?></p>\n    <?php endif; ?>\n</body>\n</html>\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-wyswietlanie-z-tablic-w-echo/typowe-bledy-w-php",
        "extra": true
      }
    ]
  },
  {
    "name": "Zadanie końcowe",
    "lessons": [
      {
        "id": 16,
        "group": "Zadanie końcowe",
        "title": "Arkusz treningowy „Szkolna wypożyczalnia”",
        "overview": "<p><strong>Cel:</strong> Połączysz SQL, PHP i HTML w autorskim arkuszu treningowym.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Zacznij od importu i zapytania SELECT. Dopiero gdy wynik jest poprawny, pokaż go w PHP.</li><li>Pracuj w kolejności: podstawowa tabela → filtrowanie GET → zapis POST. W zadaniu końcowym dochodzi czwarte zapytanie agregujące; rób je po głównej ścieżce.</li></ol><p class=\"note\">Nie podajemy tutaj pełnego rozwiązania. Zacznij od plików startowych dostępnych w Laboratorium.</p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Pobierz pliki ucznia. Użyj folderu <code>arkusz-wypozyczalnia</code> oraz bazy <code>wypozyczalnia.sql</code>, nie bazy warsztatów.</li><li>Otwórz pełne polecenie poniżej. Najpierw ukończ misję podstawową, potem włącz filtrowanie i rezerwację w dwóch dalszych misjach.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Bez filtra są trzy dostępne urządzenia. Dla kategorii Foto dwa. Poprawna rezerwacja tworzy jeden rekord, a błędne dane nie zmieniają tabeli.</p><details class=\"practice-solution\"><summary>Pełne polecenie i kryteria arkusza</summary><p>Pobierz folder <code>arkusz-wypozyczalnia</code> z <a href=\"#materialy\">materiałów</a>. Pracuj na kopii w <code>htdocs</code>. Uruchom Apache i MySQL. W phpMyAdmin utwórz pustą bazę <code>wypozyczalnia_php</code> i zaimportuj plik <code>wypozyczalnia.sql</code>. Sprawdź, że widzisz trzy tabele oraz pięć rekordów w tabeli <code>sprzet</code>.</p>\n<h3>Kwerendy SQL</h3>\n<p>Zapisz poniższe zapytania w pliku <code>kwerendy.txt</code> i wykonaj je w phpMyAdmin.</p>\n<ol>\n<li>Wybierz <code>id</code> i <code>nazwa</code> wszystkich typów, rosnąco według <code>id</code>.</li>\n<li>Wybierz <code>id</code> i <code>nazwa</code> dostępnego sprzętu, alfabetycznie według nazwy.</li>\n<li>Wybierz nazwę sprzętu i nazwę jego typu. Uwzględnij wyłącznie dostępny sprzęt z typu o ID 1. Sortuj po nazwie sprzętu.</li>\n<li>Pokaż nazwę każdego typu oraz liczbę dostępnych urządzeń tego typu. Uwzględnij również typy z wynikiem 0. W nazwie kolumny wyniku użyj aliasu <code>liczba</code>, a kolejność ustal rosnąco według ID typu.</li>\n</ol>\n<h3>Witryna i skrypty</h3>\n<ol>\n<li>Uzupełnij <code>index.php</code> i <code>style.css</code>. Zachowaj tytuł, kodowanie UTF-8 oraz dwie sekcje z dostarczonej makiety. Nagłówek ma mieć tło <code>#274060</code> i biały tekst. Na ekranie o szerokości od 800 px umieść sekcje obok siebie, a na węższym jedna pod drugą. Dodaj odstęp co najmniej 16 px między sekcjami.</li>\n<li>Pod filtrem wyświetl tabelę z nagłówkami <code>ID</code>, <code>Nazwa</code>, <code>Typ</code>. Nadaj tabeli obramowania widoczne między komórkami. Pobieraj tylko dostępny sprzęt, z nazwą typu, alfabetycznie według nazwy sprzętu.</li>\n<li>Filtr GET odczytuje <code>typ</code>. Pierwsze wejście i opcja <code>Wszystkie</code> dają pełną listę dostępnego sprzętu. ID 1–3 zawęża wyniki. Po wybraniu ID 3 tabela nie ma wierszy danych, a strona pokazuje <code>Brak dostępnego sprzętu.</code> Nieprawidłowa wartość filtra daje komunikat i pustą listę. Przekaż ID do zapytania jako parametr.</li>\n<li>Formularz POST odczytuje pola <code>sprzet</code>, <code>grupa</code> i <code>dni</code>. PHP sprawdza dodatnie całkowite ID, niepustą po <code>trim</code> nazwę grupy do 60 bajtów oraz całkowitą liczbę dni od 1 do 7. Dodaj wpis tylko dla istniejącego i dostępnego sprzętu. Dane wpisane w formularzu przekaż do zapytania jako parametry.</li>\n<li>Po skutecznym zapisie pokaż <code>Zapisano rezerwację.</code> Przy błędnych danych pokaż czytelny komunikat. Sprawdź obie odpowiedzi oraz liczbę wierszy w tabeli <code>rezerwacje</code>.</li>\n</ol>\n<p>Oddaj <code>index.php</code>, <code>style.css</code>, <code>kwerendy.txt</code>; połączenie z bazą umieść bezpośrednio w <code>index.php</code>.</p>\n</details>",
        "quiz": [
          {
            "prompt": "Który rodzaj połączenia w kwerendzie 4 może zachować typ bez dostępnego sprzętu?",
            "options": [
              "<code>LEFT JOIN</code>",
              "<code>CROSS JOIN</code>",
              "<code>INNER JOIN</code>."
            ],
            "answer": 0
          },
          {
            "prompt": "Co należy sprawdzić, żeby ocenić wynik POST?",
            "options": [
              "Wyłącznie wygląd przycisku",
              "Komunikat i zmiany w tabeli <code>rezerwacje</code>",
              "Wyłącznie adres strony."
            ],
            "answer": 1
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Zaimportuj bazę, wykonaj kwerendy i ustaw wygląd statycznej strony. Wyniki kolejnych kwerend obejmują 3 typy, 3 dostępne urządzenia i 2 pozycje dla Foto. W kwerendzie 4 oczekuj kolejno <code>2, 1, 0</code>.",
            "files": [
              {
                "name": "index.php",
                "content": "<?php\n// Tu przygotuj połączenie, obsługę POST i dane dla listy sprzętu.\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Szkolna wypożyczalnia</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <header><h1>Szkolna wypożyczalnia</h1></header>\n    <main>\n        <section>\n            <h2>Dostępny sprzęt</h2>\n            <form method=\"get\" action=\"index.php\">\n                <label for=\"typ\">Typ sprzętu</label>\n                <select id=\"typ\" name=\"typ\">\n                    <option value=\"\">Wszystkie</option>\n                    <option value=\"1\">Foto</option>\n                    <option value=\"2\">Prezentacja</option>\n                    <option value=\"3\">Audio</option>\n                </select>\n                <button type=\"submit\">Filtruj</button>\n            </form>\n            <!-- Tu wstaw wyniki odczytu z bazy. -->\n        </section>\n        <section>\n            <h2>Rezerwacja</h2>\n            <form method=\"post\" action=\"index.php\">\n                <label for=\"sprzet\">ID sprzętu</label>\n                <input id=\"sprzet\" name=\"sprzet\" type=\"number\" min=\"1\" required>\n                <label for=\"grupa\">Grupa</label>\n                <input id=\"grupa\" name=\"grupa\" maxlength=\"60\" required>\n                <label for=\"dni\">Liczba dni</label>\n                <input id=\"dni\" name=\"dni\" type=\"number\" min=\"1\" max=\"7\" required>\n                <button type=\"submit\">Zarezerwuj</button>\n            </form>\n            <!-- Tu wstaw komunikat po wysłaniu rezerwacji. -->\n        </section>\n    </main>\n</body>\n</html>\n"
              },
              {
                "name": "style.css",
                "content": "/* Dopisz style nagłówka, układu, formularzy i tabeli zgodnie z arkuszem. */\n"
              },
              {
                "name": "kwerendy.txt",
                "content": "-- Kwerenda 1\n\n-- Kwerenda 2\n\n-- Kwerenda 3\n\n-- Kwerenda 4\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Wczytaj listę sprzętu w PHP i uruchom filtrowanie GET. Pierwsze wejście: <code>Aparat cyfrowy</code>, <code>Projektor</code>, <code>Statyw</code>. <code>?typ=1</code>: aparat i statyw. <code>?typ=3</code>: komunikat o braku sprzętu. <code>?typ=abc</code>: komunikat o błędzie.",
            "files": [
              {
                "name": "index.php",
                "content": "<?php\n// Tu przygotuj połączenie, obsługę POST i dane dla listy sprzętu.\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Szkolna wypożyczalnia</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <header><h1>Szkolna wypożyczalnia</h1></header>\n    <main>\n        <section>\n            <h2>Dostępny sprzęt</h2>\n            <form method=\"get\" action=\"index.php\">\n                <label for=\"typ\">Typ sprzętu</label>\n                <select id=\"typ\" name=\"typ\">\n                    <option value=\"\">Wszystkie</option>\n                    <option value=\"1\">Foto</option>\n                    <option value=\"2\">Prezentacja</option>\n                    <option value=\"3\">Audio</option>\n                </select>\n                <button type=\"submit\">Filtruj</button>\n            </form>\n            <!-- Tu wstaw wyniki odczytu z bazy. -->\n        </section>\n        <section>\n            <h2>Rezerwacja</h2>\n            <form method=\"post\" action=\"index.php\">\n                <label for=\"sprzet\">ID sprzętu</label>\n                <input id=\"sprzet\" name=\"sprzet\" type=\"number\" min=\"1\" required>\n                <label for=\"grupa\">Grupa</label>\n                <input id=\"grupa\" name=\"grupa\" maxlength=\"60\" required>\n                <label for=\"dni\">Liczba dni</label>\n                <input id=\"dni\" name=\"dni\" type=\"number\" min=\"1\" max=\"7\" required>\n                <button type=\"submit\">Zarezerwuj</button>\n            </form>\n            <!-- Tu wstaw komunikat po wysłaniu rezerwacji. -->\n        </section>\n    </main>\n</body>\n</html>\n"
              },
              {
                "name": "style.css",
                "content": "/* Dopisz style nagłówka, układu, formularzy i tabeli zgodnie z arkuszem. */\n"
              },
              {
                "name": "kwerendy.txt",
                "content": "-- Kwerenda 1\n\n-- Kwerenda 2\n\n-- Kwerenda 3\n\n-- Kwerenda 4\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Uruchom rezerwację POST. Dla ID 2, grupy <code>4ip</code> i 7 dni pojawia się potwierdzenie oraz jeden nowy rekord. Dla ID 4, nieistniejącego ID, pustej grupy lub 8 dni nie przybywa żaden rekord.",
            "files": [
              {
                "name": "index.php",
                "content": "<?php\n// Tu przygotuj połączenie, obsługę POST i dane dla listy sprzętu.\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Szkolna wypożyczalnia</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <header><h1>Szkolna wypożyczalnia</h1></header>\n    <main>\n        <section>\n            <h2>Dostępny sprzęt</h2>\n            <form method=\"get\" action=\"index.php\">\n                <label for=\"typ\">Typ sprzętu</label>\n                <select id=\"typ\" name=\"typ\">\n                    <option value=\"\">Wszystkie</option>\n                    <option value=\"1\">Foto</option>\n                    <option value=\"2\">Prezentacja</option>\n                    <option value=\"3\">Audio</option>\n                </select>\n                <button type=\"submit\">Filtruj</button>\n            </form>\n            <!-- Tu wstaw wyniki odczytu z bazy. -->\n        </section>\n        <section>\n            <h2>Rezerwacja</h2>\n            <form method=\"post\" action=\"index.php\">\n                <label for=\"sprzet\">ID sprzętu</label>\n                <input id=\"sprzet\" name=\"sprzet\" type=\"number\" min=\"1\" required>\n                <label for=\"grupa\">Grupa</label>\n                <input id=\"grupa\" name=\"grupa\" maxlength=\"60\" required>\n                <label for=\"dni\">Liczba dni</label>\n                <input id=\"dni\" name=\"dni\" type=\"number\" min=\"1\" max=\"7\" required>\n                <button type=\"submit\">Zarezerwuj</button>\n            </form>\n            <!-- Tu wstaw komunikat po wysłaniu rezerwacji. -->\n        </section>\n    </main>\n</body>\n</html>\n"
              },
              {
                "name": "style.css",
                "content": "/* Dopisz style nagłówka, układu, formularzy i tabeli zgodnie z arkuszem. */\n"
              },
              {
                "name": "kwerendy.txt",
                "content": "-- Kwerenda 1\n\n-- Kwerenda 2\n\n-- Kwerenda 3\n\n-- Kwerenda 4\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "index.php",
            "content": "<?php\n// Tu przygotuj połączenie, obsługę POST i dane dla listy sprzętu.\n?>\n<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Szkolna wypożyczalnia</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n    <header><h1>Szkolna wypożyczalnia</h1></header>\n    <main>\n        <section>\n            <h2>Dostępny sprzęt</h2>\n            <form method=\"get\" action=\"index.php\">\n                <label for=\"typ\">Typ sprzętu</label>\n                <select id=\"typ\" name=\"typ\">\n                    <option value=\"\">Wszystkie</option>\n                    <option value=\"1\">Foto</option>\n                    <option value=\"2\">Prezentacja</option>\n                    <option value=\"3\">Audio</option>\n                </select>\n                <button type=\"submit\">Filtruj</button>\n            </form>\n            <!-- Tu wstaw wyniki odczytu z bazy. -->\n        </section>\n        <section>\n            <h2>Rezerwacja</h2>\n            <form method=\"post\" action=\"index.php\">\n                <label for=\"sprzet\">ID sprzętu</label>\n                <input id=\"sprzet\" name=\"sprzet\" type=\"number\" min=\"1\" required>\n                <label for=\"grupa\">Grupa</label>\n                <input id=\"grupa\" name=\"grupa\" maxlength=\"60\" required>\n                <label for=\"dni\">Liczba dni</label>\n                <input id=\"dni\" name=\"dni\" type=\"number\" min=\"1\" max=\"7\" required>\n                <button type=\"submit\">Zarezerwuj</button>\n            </form>\n            <!-- Tu wstaw komunikat po wysłaniu rezerwacji. -->\n        </section>\n    </main>\n</body>\n</html>\n"
          },
          {
            "name": "style.css",
            "content": "/* Dopisz style nagłówka, układu, formularzy i tabeli zgodnie z arkuszem. */\n"
          },
          {
            "name": "kwerendy.txt",
            "content": "-- Kwerenda 1\n\n-- Kwerenda 2\n\n-- Kwerenda 3\n\n-- Kwerenda 4\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/projekt-formularzy-przyklady",
        "extra": false
      }
    ]
  },
  {
    "name": "Uzupełnienie PHP i MySQL",
    "lessons": [
      {
        "id": 17,
        "group": "Uzupełnienie PHP i MySQL",
        "title": "Odczyt rekordów z wyniku MySQLi",
        "overview": "<p><strong>Cel:</strong> Rozpoznasz, jak odczytać ten sam rekord za pomocą nazw kolumn, indeksów i tablicy wielu wierszy.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Najpierw wykonaj <code>SELECT</code> w phpMyAdmin, potem przekaż identyczne zapytanie do <code>mysqli_query()</code>. Tu otrzymasz dwa wiersze: Robot mobilny (12) i Modelowanie 3D (10).</li><li>Każde pobranie pojedynczego wiersza przesuwa odczyt do następnego. Przy końcu wyniku pętla <code>while</code> się kończy. <code>mysqli_fetch_all()</code> pobiera naraz tylko wiersze, które jeszcze pozostały; dla długich list zwykle wygodniej przetwarzać po jednym.</li><li>Używaj różnych nazw lub aliasów w SELECT, jeśli dwie kolumny mają taką samą nazwę, np. przy JOIN. W trybie nazw ostatnia wartość nadpisze wcześniejszą.</li></ol><h3>Najpierw podstawy · odczyt po nazwie kolumny</h3><pre><code class=\"language-php\">&lt;?php\n$db = mysqli_connect(&#39;localhost&#39;, &#39;root&#39;, &#39;&#39;, &#39;pracownia_php&#39;);\nmysqli_set_charset($db, &#39;utf8mb4&#39;);\n\n$sql = &#39;SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id&#39;;\n$wynik = mysqli_query($db, $sql);\n\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo htmlspecialchars($wiersz[&#39;tytul&#39;]) . &#39;&lt;br&gt;&#39;;\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n</code></pre><h3>Porównanie czterech funkcji tablicowych</h3><table><caption>Ten sam wynik SELECT na osobnym, świeżym wyniku dla każdej próby</caption><thead><tr><th scope=\"col\">Funkcja</th><th scope=\"col\">Co zwraca?</th><th scope=\"col\">Jak odczytać tytuł?</th></tr></thead><tbody><tr><th scope=\"row\"><code>mysqli_fetch_assoc($wynik)</code></th><td>Jeden wiersz; klucze to nazwy kolumn lub aliasy. Najczytelniejszy wybór do tabeli na INF.03.</td><td><code>$wiersz[&#39;tytul&#39;] → Robot mobilny</code></td></tr><tr><th scope=\"row\"><code>mysqli_fetch_row($wynik)</code></th><td>Jeden wiersz; indeksy od 0, w kolejności z listy SELECT.</td><td><code>$wiersz[0] → Robot mobilny; $wiersz[1] → 12</code></td></tr><tr><th scope=\"row\"><code>mysqli_fetch_array($wynik, MYSQLI_ASSOC)</code></th><td>Jeden wiersz; tylko nazwy kolumn, tak jak w fetch_assoc.</td><td><code>$wiersz[&#39;tytul&#39;] → Robot mobilny</code></td></tr><tr><th scope=\"row\"><code>mysqli_fetch_array($wynik, MYSQLI_NUM)</code></th><td>Jeden wiersz; tylko indeksy, tak jak w fetch_row.</td><td><code>$wiersz[0] → Robot mobilny</code></td></tr><tr><th scope=\"row\"><code>mysqli_fetch_array($wynik, MYSQLI_BOTH)</code></th><td>Jeden wiersz; oba rodzaje kluczy. To domyślny tryb fetch_array.</td><td><code>$wiersz[0] oraz $wiersz[&#39;tytul&#39;] → Robot mobilny</code></td></tr><tr><th scope=\"row\"><code>mysqli_fetch_all($wynik, MYSQLI_ASSOC)</code></th><td>Wszystkie pozostałe wiersze jako tablica wierszy. Domyślnie MYSQLI_NUM; można wybrać także MYSQLI_ASSOC lub MYSQLI_BOTH.</td><td><code>$wiersze[0][&#39;tytul&#39;] → Robot mobilny; $wiersze[1][&#39;tytul&#39;] → Modelowanie 3D</code></td></tr></tbody></table><details class=\"practice-solution\"><summary>Dla chętnych: obiekt, pojedyncza kolumna i informacje o wyniku</summary><ol><li><code>mysqli_fetch_object($wynik)</code> zwraca następny wiersz jako obiekt. Odczyt: <code>$obiekt-&gt;tytul</code>. Nie jest to tablica.</li><li><code>mysqli_fetch_column($wynik, 0)</code> (PHP 8.1+) pobiera jedną kolumnę z następnego wiersza, jako pojedynczą wartość. Kolejne wywołanie czyta kolejny wiersz, a nie kolejną kolumnę w tym samym wierszu.</li><li><code>mysqli_fetch_lengths($wynik)</code> zwraca długości wartości w bajtach z ostatniego pobranego wiersza albo <code>false</code>, gdy nie ma bieżącego wiersza. Nie pobiera nowego rekordu.</li><li><code>mysqli_fetch_field()</code>, <code>mysqli_fetch_field_direct()</code> i <code>mysqli_fetch_fields()</code> opisują kolumny wyniku (np. nazwy), a nie dane rekordów. Zwracają metadane jednej kolumny, kolumny pod wskazanym indeksem lub wszystkich kolumn.</li><li><code>mysqli_num_rows($wynik)</code> podaje liczbę wierszy. <code>mysqli_data_seek($wynik, 0)</code> może wrócić na początek niepustego wyniku buforowanego; do porównania w tej lekcji po prostu uruchamiamy każde ćwiczenie osobno.</li></ol></details><p><a href=\"https://www.php.net/manual/en/mysqli-result.fetch-array.php\" target=\"_blank\" rel=\"noopener noreferrer\">Podręcznik PHP: tryby fetch_array ↗</a></p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Uruchom <code>odczyt_assoc.php</code> i <code>odczyt_row.php</code> osobno. Sprawdź, czy oba dają ten sam tekst.</li><li>W <code>odczyt_array.php</code> sprawdź <code>MYSQLI_ASSOC</code>, <code>MYSQLI_NUM</code>, <code>MYSQLI_BOTH</code> i dobierz zapis klucza.</li><li>W <code>odczyt_all.php</code> znajdź tablicę wszystkich rekordów i pętlę <code>foreach</code>. Dodaj po myślniku liczbę miejsc.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Oba tytuły pozostają w tej samej kolejności. Ostatnie ćwiczenie pokazuje „Robot mobilny – 12” i „Modelowanie 3D – 10”.</p>",
        "quiz": [
          {
            "prompt": "Która funkcja pobiera jeden wiersz i pozwala użyć <code>$wiersz[&#39;tytul&#39;]</code>?",
            "options": [
              "<code>mysqli_fetch_assoc()</code>",
              "<code>mysqli_fetch_row()</code>",
              "<code>mysqli_num_rows()</code>"
            ],
            "answer": 0
          },
          {
            "prompt": "Co pozostanie dla <code>mysqli_fetch_all()</code>, jeżeli jedno wcześniejsze pobranie zużyło pierwszy z dwóch wierszy?",
            "options": [
              "Brak wierszy.",
              "Tylko drugi wiersz.",
              "Oba wiersze."
            ],
            "answer": 1
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Zmień odczyt w <code>odczyt_row.php</code> tak, aby wypisać liczbę miejsc (12 i 10).",
            "files": [
              {
                "name": "odczyt_row.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id';\n$wynik = mysqli_query($db, $sql);\n\nwhile ($wiersz = mysqli_fetch_row($wynik)) {\n    echo htmlspecialchars($wiersz[0]) . '<br>';\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "W <code>odczyt_array.php</code> wybierz <code>MYSQLI_ASSOC</code> i zostaw tylko odczyt po nazwie kolumny.",
            "files": [
              {
                "name": "odczyt_array.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id';\n$wynik = mysqli_query($db, $sql);\n\n$wiersz = mysqli_fetch_array($wynik, MYSQLI_BOTH);\nif ($wiersz !== null && $wiersz !== false) {\n    echo htmlspecialchars($wiersz['tytul']) . ' / ' . htmlspecialchars($wiersz[0]);\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Przed <code>mysqli_fetch_all()</code> pobierz i wypisz pierwszy wiersz osobno. Następnie wypisz pozostałe wiersze przez <code>foreach</code>. Każdy tytuł powinien pojawić się raz.",
            "files": [
              {
                "name": "odczyt_all.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id';\n$wynik = mysqli_query($db, $sql);\n\n$wiersze = mysqli_fetch_all($wynik, MYSQLI_ASSOC);\nforeach ($wiersze as $wiersz) {\n    echo htmlspecialchars($wiersz['tytul']) . '<br>';\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "odczyt_assoc.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id';\n$wynik = mysqli_query($db, $sql);\n\nwhile ($wiersz = mysqli_fetch_assoc($wynik)) {\n    echo htmlspecialchars($wiersz['tytul']) . '<br>';\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
          },
          {
            "name": "odczyt_row.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id';\n$wynik = mysqli_query($db, $sql);\n\nwhile ($wiersz = mysqli_fetch_row($wynik)) {\n    echo htmlspecialchars($wiersz[0]) . '<br>';\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
          },
          {
            "name": "odczyt_array.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id';\n$wynik = mysqli_query($db, $sql);\n\n$wiersz = mysqli_fetch_array($wynik, MYSQLI_BOTH);\nif ($wiersz !== null && $wiersz !== false) {\n    echo htmlspecialchars($wiersz['tytul']) . ' / ' . htmlspecialchars($wiersz[0]);\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
          },
          {
            "name": "odczyt_all.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$sql = 'SELECT tytul, miejsca FROM warsztaty WHERE id IN (1, 2) ORDER BY id';\n$wynik = mysqli_query($db, $sql);\n\n$wiersze = mysqli_fetch_all($wynik, MYSQLI_ASSOC);\nforeach ($wiersze as $wiersz) {\n    echo htmlspecialchars($wiersz['tytul']) . '<br>';\n}\n\nmysqli_free_result($wynik);\nmysqli_close($db);\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-7-wysylanie-zapytan-sql-do-bazy-danych",
        "extra": true
      },
      {
        "id": 18,
        "group": "Uzupełnienie PHP i MySQL",
        "title": "Osobny plik połączenia: require",
        "overview": "<p><strong>Cel:</strong> Przeniesiesz wspólne połączenie z bazą do drugiego pliku, bez zmiany zapytania ani wyniku.</p>",
        "theory": "<h3>Co musisz wiedzieć</h3><ol><li>Na egzaminie możesz otworzyć połączenie bezpośrednio w każdym skrypcie. Tak pracowaliśmy w <a href=\"#lekcja-11/teoria\">lekcji 11</a>. Osobny plik przydaje się, gdy kilka skryptów ma te same dane połączenia.</li><li><code>require</code> wczytuje i wykonuje wskazany plik w tym miejscu. Plik połączenia tworzy zmienną <code>$db</code>, a dalszy kod jej używa. <code>__DIR__</code> oznacza katalog pliku, w którym zapisano tę instrukcję.</li><li>Gdy brakuje wymaganego pliku, PHP przerywa normalne wykonanie skryptu. <code>include</code> zwykle zgłasza ostrzeżenie i pozwala iść dalej; nie używaj go do niezbędnego połączenia. <code>require_once</code> nie wczyta drugi raz tego samego pliku w jednym żądaniu.</li></ol><h3>1. Jeden plik · liczba_bez_require.php</h3><pre><code class=\"language-php\">&lt;?php\n$db = mysqli_connect(&#39;localhost&#39;, &#39;root&#39;, &#39;&#39;, &#39;pracownia_php&#39;);\nmysqli_set_charset($db, &#39;utf8mb4&#39;);\n\n$wynik = mysqli_query($db, &#39;SELECT COUNT(*) AS liczba FROM warsztaty&#39;);\n$wiersz = mysqli_fetch_assoc($wynik);\necho &#39;Liczba warsztatów: &#39; . $wiersz[&#39;liczba&#39;];\nmysqli_close($db);\n</code></pre><h3>2. Plik wspólny · polaczenie_include.php</h3><pre><code class=\"language-php\">&lt;?php\n$db = mysqli_connect(&#39;localhost&#39;, &#39;root&#39;, &#39;&#39;, &#39;pracownia_php&#39;);\nmysqli_set_charset($db, &#39;utf8mb4&#39;);\n</code></pre><h3>3. Ten sam SELECT, ale dwa pliki · liczba_z_require.php</h3><pre><code class=\"language-php\">&lt;?php\nrequire __DIR__ . &#39;/polaczenie_include.php&#39;;\n\n$wynik = mysqli_query($db, &#39;SELECT COUNT(*) AS liczba FROM warsztaty&#39;);\n$wiersz = mysqli_fetch_assoc($wynik);\necho &#39;Liczba warsztatów: &#39; . $wiersz[&#39;liczba&#39;];\nmysqli_close($db);\n</code></pre><p>Plik połączenia nic nie wypisuje. Używaj ustalonej ścieżki zapisanej w kodzie. <a href=\"https://www.php.net/manual/en/function.require.php\" target=\"_blank\" rel=\"noopener noreferrer\">Podręcznik PHP: require ↗</a></p>",
        "lab": "<h3>Jedno ćwiczenie, jeden wynik</h3><ol><li>Zapisz trzy pliki obok siebie. Przygotuj bazę jak w lekcji 11.</li><li>Otwórz <code>liczba_bez_require.php</code> i <code>liczba_z_require.php</code>. Porównaj wyniki i wskaż, w którym pliku jest połączenie.</li><li>Na lokalnej kopii tymczasowo zmień nazwę <code>polaczenie_include.php</code>. Sprawdź, który wariant dalej działa. Przywróć nazwę.</li></ol><p class=\"note\"><strong>Sprawdź wynik:</strong> Oba warianty wypisują „Liczba warsztatów: 4”. Po zmianie nazwy pliku działa tylko wariant z połączeniem w tym samym skrypcie.</p>",
        "quiz": [
          {
            "prompt": "Co oznacza <code>__DIR__</code>?",
            "options": [
              "Katalog bieżącego pliku PHP.",
              "Nazwę bazy danych.",
              "Adres phpMyAdmin."
            ],
            "answer": 0
          },
          {
            "prompt": "Gdzie powstaje zmienna <code>$db</code> w wersji dwuplikowej?",
            "options": [
              "<code>liczba_bez_require.php</code>",
              "<code>polaczenie_include.php</code>",
              "W phpMyAdmin."
            ],
            "answer": 1
          }
        ],
        "missions": [
          {
            "label": "Podstawowy",
            "brief": "Znajdź połączenie w wersji jednoplikowej i wskaż jego odpowiednik w wersji dwuplikowej.",
            "files": [
              {
                "name": "polaczenie_include.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n"
              },
              {
                "name": "liczba_bez_require.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
              },
              {
                "name": "liczba_z_require.php",
                "content": "<?php\nrequire __DIR__ . '/polaczenie_include.php';\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Średni",
            "brief": "Umieść plik z połączeniem w katalogu „wspolne” i dostosuj stałą ścieżkę w <code>require</code>.",
            "files": [
              {
                "name": "polaczenie_include.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n"
              },
              {
                "name": "liczba_bez_require.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
              },
              {
                "name": "liczba_z_require.php",
                "content": "<?php\nrequire __DIR__ . '/polaczenie_include.php';\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
              }
            ]
          },
          {
            "label": "Trudny",
            "brief": "Utwórz drugi skrypt, który dołącza ten sam plik i zlicza tylko aktywne warsztaty. Wynik powinien wynosić 3.",
            "files": [
              {
                "name": "polaczenie_include.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n"
              },
              {
                "name": "liczba_bez_require.php",
                "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
              },
              {
                "name": "liczba_z_require.php",
                "content": "<?php\nrequire __DIR__ . '/polaczenie_include.php';\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
              }
            ]
          }
        ],
        "examples": [
          {
            "name": "polaczenie_include.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n"
          },
          {
            "name": "liczba_bez_require.php",
            "content": "<?php\n$db = mysqli_connect('localhost', 'root', '', 'pracownia_php');\nmysqli_set_charset($db, 'utf8mb4');\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
          },
          {
            "name": "liczba_z_require.php",
            "content": "<?php\nrequire __DIR__ . '/polaczenie_include.php';\n\n$wynik = mysqli_query($db, 'SELECT COUNT(*) AS liczba FROM warsztaty');\n$wiersz = mysqli_fetch_assoc($wynik);\necho 'Liczba warsztatów: ' . $wiersz['liczba'];\nmysqli_close($db);\n"
          }
        ],
        "gitbook": "https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-6-polaczenie-z-mysql",
        "extra": true
      }
    ]
  }
];
