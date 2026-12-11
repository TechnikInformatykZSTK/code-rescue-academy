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
 const lessonWarmups = new Map([[1,0],[3,1],[7,2],[6,3],[8,4],[16,5]]);

 function setupJavaScriptIntro() {
    const home = document.querySelector('.cr-welcome');
    const tools = document.querySelector('.tool-nav');
    if (!home || !tools || typeof crTool !== 'function') return; // Not the PHP track.

    // Put the shared actions above the map as well as above the lesson, including on mobile.
    const shell = home.closest('.shell');
    shell.classList.add('cr-course-shell');
    tools.classList.add('cr-top-nav');
    for (const [tool,key] of Object.entries({course:'lesson',repair:'repair',skills:'skills',exam:'exam'})) {
        const button = tools.querySelector('[data-tool="'+tool+'"]');
        if (button) button.dataset.courseNav = key;
    }
    tools.setAttribute('role','navigation');
    tools.setAttribute('aria-label','Główna nawigacja kursu JavaScript');
    shell.prepend(tools);
    const css = document.createElement('style');
    css.textContent = `.cr-intro-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .cr-intro-actions a{display:inline-block;text-decoration:none}
      .cr-warmup-intro{border:1px solid var(--line);border-radius:11px;padding:12px 14px;margin:12px 0 16px;background:var(--panel2)}
      .cr-warmup-intro>summary{cursor:pointer;font-weight:700}
      .cr-warmup-intro>p{margin:8px 0 0;color:var(--muted)}`;
    document.head.append(css);

    home.querySelector('rescue-practice')?.remove();
    const title = home.querySelector('h2');
    title.textContent = 'Wprowadzenie do kursu JavaScript';
    home.querySelector('p').textContent = 'Zaczniesz od pierwszych skryptów, a potem przećwiczysz formularze i reakcje strony na kliknięcia. Nie musisz nic instalować. Przykłady z laboratorium uruchomisz tutaj, w przeglądarce.';
    const start = document.createElement('a');
    start.className = 'btn primary';
    start.href = '#lekcja1';
    start.textContent = 'Zacznij od lekcji 1';
    const choose = document.getElementById('crChooseLesson');
    const actions = document.createElement('div');
    actions.className = 'cr-intro-actions';
    choose.before(actions);
    actions.append(start, choose, home.querySelector('.cr-php-entry'));
    home.querySelector('.cr-welcome-tip').textContent = 'Najpierw spróbuj przewidzieć wynik. W lekcjach z rozgrzewką znajdziesz jedno krótkie pytanie przed teorią. Możesz je pominąć i od razu czytać dalej.';

    const intro = document.createElement('a');
    intro.className = 'btn';
    intro.dataset.courseNav = 'intro';
    intro.href = location.pathname + location.search;
    intro.textContent = '👋 Wprowadzenie';
    tools.prepend(intro);
    const sidebar = shell.querySelector('.sidebar');
    const map = document.createElement('details');
    map.className = 'cr-mobile-map';
    const mapToggle = document.createElement('summary');
    mapToggle.innerHTML = '<span aria-hidden="true">📚</span> Mapa kursu';
    map.append(mapToggle,...sidebar.childNodes);
    sidebar.append(map);
    const narrow = matchMedia('(max-width: 740px)');
    const syncMap = () => { map.open = !narrow.matches; };
    syncMap();
    narrow.addEventListener('change',syncMap);
    choose.addEventListener('click',()=>{ map.open = true; },true);
    map.addEventListener('click',event=>{
        if (narrow.matches && event.target.closest('.coursemap a')) map.open = false;
    });

    const guide = document.getElementById('crStudentGuide');
    const isLesson = /^#lekcja(?:[1-9]|[12][0-9]|3[0-4])$/.test(location.hash);
    const setIntro = on => {
        home.classList.toggle('hidden',!on);
        guide.classList.toggle('hidden',!on);
        intro.classList.toggle('active',on);
        const badges = document.getElementById('stage')?.parentElement;
        if (badges) badges.hidden = on;
        if (on) intro.setAttribute('aria-current','page');
        else intro.removeAttribute('aria-current');
        for (const button of tools.querySelectorAll('button[data-tool]')) {
            if (!on && button.classList.contains('active')) button.setAttribute('aria-current','page');
            else button.removeAttribute('aria-current');
        }
    };
    if (!isLesson) {
        crTool('intro');
        document.title = 'CODE RESCUE Academy – Wprowadzenie do JavaScriptu';
        document.querySelector('header small').textContent = 'JavaScript · kurs krok po kroku · INF.03';
    } else {
        const current = document.getElementById('go'+lessonNumber);
        const module = current?.closest('.module-group');
        if (module) module.open = true;
        current?.setAttribute('aria-current','page');
    }
    setIntro(!isLesson);
    const lessonButton = document.getElementById('tool-course');
    lessonButton.addEventListener('click',event=>{
        if (!isLesson) {
            event.stopImmediatePropagation();
            location.hash = 'lekcja1';
        }
    },true);
    for (const button of tools.querySelectorAll('button[data-tool]')) {
        button.addEventListener('click',()=>{
            setIntro(false);
            if (button.dataset.tool==='course') return;
            // Keep the selected tool's controls in reach without jumping into a hidden lesson.
            document.getElementById('toolPanel-'+button.dataset.tool)?.querySelector('h2')?.scrollIntoView({block:'nearest'});
        });
    }

    if (lessonWarmups.has(lessonNumber)) {
        const box = document.createElement('details');
        box.className = 'cr-warmup-intro';
        const label = document.createElement('summary');
        label.textContent = '💡 Wprowadzenie do lekcji: krótka rozgrzewka';
        const prompt = document.createElement('p');
        prompt.textContent = 'Spróbuj przewidzieć wynik. To próba bez punktów; możesz od razu przejść do teorii poniżej.';
        const exercise = document.createElement('rescue-practice');
        exercise.setAttribute('lesson',String(lessonNumber));
        box.append(label,prompt,exercise);
        document.getElementById('chapterTabs').before(box);
    }
 }

 customElements.define('rescue-practice',class extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const single=this.hasAttribute('lesson');
 const taskIndex=lessonWarmups.get(Number(this.getAttribute('lesson')));
 if(single && taskIndex===undefined)return;
 const tasks=single?[js[taskIndex]]:this.hasAttribute('php')?php:js;
 const solved=new Set();
 root.innerHTML=`<style>:host{display:block;margin:16px 0;color:#edf6ff;text-align:left;font:16px/1.5 system-ui;min-width:0}section{background:#102238;border:1px solid #416079;border-radius:16px;padding:clamp(14px,3vw,26px)}small,a{color:#7eead6}h3{margin:8px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#071424;padding:16px;border-radius:10px;color:#ffe1a0;font:15px/1.65 monospace}button,input,select{font:inherit;padding:9px 12px;border-radius:8px;border:1px solid #688499;max-width:100%;box-sizing:border-box;margin:5px 4px 5px 0}button,select{background:#203951;color:white;cursor:pointer}button[type=submit]{background:#71ead1;color:#082338;font-weight:bold}label,small{display:block}progress{accent-color:#42dfbd;width:100%}a{display:inline-block;margin:8px}</style>
 <section><small>ROZGRZEWKA · Przewidź wynik</small><h3>Spróbuj bez podglądania</h3><select aria-label="Wybierz ćwiczenie"></select><progress></progress><small id="score"></small><pre></pre><form><label for="answer"></label><input id="answer" autocomplete="off" required><button type="submit">Sprawdź</button><button type="button" id="hint">Wskazówka</button></form><p role="status"></p><button id="next">Dalej →</button><a>Przećwicz w lekcji</a></section>`;
 const get=s=>root.querySelector(s),menu=get('select'),input=get('input'),status=get('[role=status]');
 tasks.forEach(([title],i)=>menu.add(new Option((i+1)+' · '+title,i)));
 if(single){
   for(const selector of ['select','progress','#score','#next','section>small:first-child'])get(selector).remove();
   get('section').style.padding='12px';
   get('h3').textContent=tasks[0][0];
 }
 function score(){
 if(single)return;
 get('progress').max=tasks.length;get('progress').value=solved.size;
 get('#score').textContent='W tej rozgrzewce rozwiązano '+solved.size+' z '+tasks.length;
 }
 function show(){
 const item=tasks[single?0:menu.selectedIndex];
 get('pre').textContent=item[1];get('label').textContent=item[2];
 input.value='';status.textContent='';get('a').hidden=!item[6];
 get('a').style.display=item[6]?'inline-block':'none';
 if(item[6])get('a').href='#kurs/'+item[6]+'/teoria';
 if(!single)get('#next').textContent=menu.selectedIndex===tasks.length-1?'Wróć do początku':'Dalej →';
 score();
 }
 menu.onchange=show;
 if(!single)get('#next').onclick=()=>{menu.selectedIndex=(menu.selectedIndex+1)%tasks.length;show();input.focus()};
 get('#hint').onclick=()=>{status.textContent=tasks[single?0:menu.selectedIndex][4];input.focus()};
 get('form').onsubmit=event=>{
 event.preventDefault();
 const i=single?0:menu.selectedIndex,item=tasks[i];
 if(input.value.trim()===item[3]){
 solved.add(i);score();status.textContent='Dobrze! '+item[5];
 }else{status.textContent='Spróbuj jeszcze raz. '+item[4];input.select()}
 };
 show();
 }
 });
 setupJavaScriptIntro();
})();
