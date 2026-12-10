(() => {
 const php = [
 ['Pierwsze echo','echo 3 * 4;', 'Jaką liczbę zobaczysz?', '12','Gwiazdka oznacza mnożenie.','Trzy bilety po 4 zł kosztują 12 zł. Zmień cenę na 5 i policz ponownie.','pierwszy-skrypt'],
 ['Zmienne','$cena = 8;\n$ile = 2;\necho $cena * $ile;', 'Ile wynosi koszt?', '16','Podstaw liczby zamiast nazw zmiennych.','8 razy 2 daje 16. Zmień liczbę sztuk na 3.','zmienne'],
 ['Warunek','$miejsca = 0;\nif ($miejsca > 0) {\n    echo "Tak";\n} else {\n    echo "Nie";\n}', 'Jaki napis pojawi się na stronie?', 'Nie','Czy zero jest większe od zera?','Warunek jest fałszywy. PHP wykona else. Sprawdź teraz jedno wolne miejsce.','warunki'],
 ['Formularz','<form method="post">\n    <input name="miasto">\n    <button>Wyślij</button>\n</form>', 'Uzupełnij klucz w $_POST["…"].', 'miasto','Spójrz na atrybut name.','Po wpisaniu Lublin zmienna $_POST["miasto"] zawiera Lublin.','formularze'],
 ['Połączenie','$db = mysqli_connect("localhost", "root", "", "sklep");','Z którą bazą łączy się skrypt?', 'sklep','Argumenty to serwer, użytkownik, hasło i nazwa bazy.','Czwarty argument wybiera bazę. Puste hasło dotyczy lokalnego przykładu.','polaczenie'],
 ['Odczyt','$sql = "SELECT nazwa FROM produkty";\n$wynik = mysqli_query($db, $sql);\nwhile ($w = mysqli_fetch_assoc($wynik)) {\n    echo htmlspecialchars($w["…"]);\n}\nmysqli_close($db);','Jaką nazwę kolumny wpiszesz zamiast wielokropka?', 'nazwa','Odczytaj słowo po SELECT.','Każdy obrót pętli pobiera kolejny produkt. htmlspecialchars pozwala wyświetlić nazwę jako tekst.','select'],
 ['Tabela','echo "<table>";\nwhile ($w = mysqli_fetch_assoc($wynik)) {\n    echo "<tr>";\n    echo "<td>" . htmlspecialchars($w["nazwa"]) . "</td>";\n    echo "</tr>";\n}\necho "</table>";','Zapytanie zwróciło 3 produkty. Ile wierszy utworzy pętla?', '3','Znajdź otwarcie tr. Ile razy wykona się ta linia?','Każdy rekord tworzy jeden wiersz. Dopisz w nim drugą komórkę z ceną i dodaj cenę do SELECT.','lista-tabela'],
 ['Zapis','INSERT INTO produkty (nazwa, cena)\nVALUES ("Zeszyt", 5)','Ile nowych rekordów doda to poprawnie wykonane polecenie?', '1','Policz zestawy wartości po VALUES.','Dwie wartości trafiają do dwóch kolumn jednego rekordu.','modyfikacja']
 ];
 const js = [
 ['Pierwsza zmiana','const imie = "Ola";\ndocument.getElementById("wynik").textContent = imie;', 'Jaki tekst zobaczysz w elemencie wynik?', 'Ola','Odczytaj wartość zmiennej po prawej stronie przypisania.','textContent ustawia tekst elementu. Podstaw własne imię.'],
 ['Obliczenie','let cena = 6;\nlet ile = 3;\nlet koszt = cena * ile;', 'Ile wynosi koszt?', '18','Pomnóż cenę przez liczbę sztuk.','6 razy 3 daje 18. Co zmienisz, aby kupić pięć sztuk?'],
 ['Dane z pola','// W polu wpisano 5\nlet x = document.getElementById("ile").value;\nlet wynik = x + 2;', 'Co zawiera wynik?', '52','value zwraca tekst. Plus może sklejać napisy.','Do tekstu 5 dołączono 2. Aby uzyskać 7, użyj Number(x) + 2.'],
 ['Warunek','let wiek = 18;\nlet cena = 20;\nif (wiek < 18) {\n    cena = 10;\n}', 'Ile wynosi cena po sprawdzeniu warunku?', '20','Czy 18 jest mniejsze od 18?','Cena pozostaje równa 20. Jak zmienić warunek, aby objąć zniżką również osoby w wieku 18 lat?'],
 ['Pętla','let suma = 0;\nfor (let i = 1; i <= 3; i++) {\n    suma += i;\n}', 'Ile wynosi suma po pętli?', '6','Zapisz kolejne wartości i na kartce.','Dodajesz 1, potem 2, potem 3. Oblicz wynik dla i <= 4.'],
 ['Kliknięcie','let licznik = 0;\nprzycisk.onclick = function () {\n    licznik++;\n    wynik.textContent = licznik;\n};','Co pokaże wynik po dwóch kliknięciach?', '2','Każde kliknięcie zwiększa licznik o jeden.','Po pierwszym kliknięciu widzisz 1, po drugim 2. Zmień przyrost na dwa.']
 ];
 customElements.define('rescue-practice',class extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const tasks=this.hasAttribute('php')?php:js;
 const solved=new Set();
 root.innerHTML=`<style>:host{display:block;margin:16px 0;color:#edf6ff;text-align:left;font:16px/1.5 system-ui;min-width:0}section{background:#102238;border:1px solid #416079;border-radius:16px;padding:clamp(14px,3vw,26px)}small,a{color:#7eead6}h3{margin:8px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#071424;padding:16px;border-radius:10px;color:#ffe1a0;font:15px/1.65 monospace}button,input,select{font:inherit;padding:9px 12px;border-radius:8px;border:1px solid #688499;max-width:100%;box-sizing:border-box;margin:5px 4px 5px 0}button,select{background:#203951;color:white;cursor:pointer}button[type=submit]{background:#71ead1;color:#082338;font-weight:bold}label,small{display:block}progress{accent-color:#42dfbd;width:100%}a{display:inline-block;margin:8px}</style>
 <section><small>ROZGRZEWKA · Przewidź wynik</small><h3>Spróbuj bez podglądania</h3><select aria-label="Wybierz ćwiczenie"></select><progress></progress><small id="score"></small><pre></pre><form><label for="answer"></label><input id="answer" autocomplete="off" required><button type="submit">Sprawdź</button><button type="button" id="hint">Wskazówka</button></form><p role="status"></p><button id="next">Dalej →</button><a>Przećwicz w lekcji</a></section>`;
 const get=s=>root.querySelector(s),menu=get('select'),input=get('input'),status=get('[role=status]');
 tasks.forEach(([title],i)=>menu.add(new Option((i+1)+' · '+title,i)));
 function score(){
 get('progress').max=tasks.length;get('progress').value=solved.size;
 get('#score').textContent='W tej rozgrzewce rozwiązano '+solved.size+' z '+tasks.length;
 }
 function show(){
 const item=tasks[menu.selectedIndex];
 get('pre').textContent=item[1];get('label').textContent=item[2];
 input.value='';status.textContent='';get('a').hidden=!item[6];
 get('a').style.display=item[6]?'inline-block':'none';
 if(item[6])get('a').href='#kurs/'+item[6]+'/teoria';
 get('#next').textContent=menu.selectedIndex===tasks.length-1?'Wróć do początku':'Dalej →';
 score();
 }
 menu.onchange=show;
 get('#next').onclick=()=>{menu.selectedIndex=(menu.selectedIndex+1)%tasks.length;show();input.focus()};
 get('#hint').onclick=()=>{status.textContent=tasks[menu.selectedIndex][4];input.focus()};
 get('form').onsubmit=event=>{
 event.preventDefault();
 const i=menu.selectedIndex,item=tasks[i];
 if(input.value.trim()===item[3]){
 solved.add(i);score();status.textContent='Dobrze! '+item[5];
 }else{status.textContent='Spróbuj jeszcze raz. '+item[4];input.select()}
 };
 show();
 }
 });
})();