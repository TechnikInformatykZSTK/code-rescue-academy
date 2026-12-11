'use strict';
globalThis.PhpInfView = ({view, navigation, book, lessons, bookState, bookStore, mountEditor, escape:e}) => {
    const {modules,glossary}=globalThis.PhpInf03;
    const units=modules.flatMap(([icon,module,list],index)=>list.map(row=>{
        const [slug,title,source,terms,exam,question,choices,answer,feedback,mission,expected]=row;
        return {slug,title,source,terms,exam,question,choices,answer,feedback,mission,expected,index};
    }));
    const stages=[['teoria','📖','Kurs i teoria','Poznaj zagadnienie'],
        ['laboratorium','🧪','Laboratorium','Zmień i uruchom kod'],
        ['quiz','🧠','Sprawdź wiedzę','Przeanalizuj kod'],
        ['misje','🎮','Misje','Wykonaj polecenie']];
    const to=(slug,stage='teoria')=>'#kurs/'+slug+'/'+stage;
    const find=slug=>units.find(u=>u.slug===slug);
    const heading=title=>'<h2 id="view-heading" tabindex="-1">'+e(title)+'</h2>';
    const external=(url,label)=>'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+' ↗</a>';
    const pack='<a class="action" href="Cwiczenia_PHP_GitBook_INF03.zip" download>Pobierz pliki i bazy ZIP</a>';
    const progressKey='code_rescue_php_inf03_progress_v1';
    const missionKey='code_rescue_php_inf03_missions_v1';
    const lastKey='code_rescue_php_inf03_last_v1';
    const progress=Object.create(null), missionState={drafts:Object.create(null)};
    const state=slug=>progress[slug]??={};
    const done=u=>stages.filter(([stage])=>state(u.slug)[stage]).length;
    const save=(key,value)=>{try {localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}};
    const load=key=>{try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}};
    const persist=()=>{
        const results=[save(progressKey,progress),save(missionKey,missionState.drafts),save(bookStore,bookState.drafts)];
        return results.every(Boolean);
    };
    const exportData=()=>({progress,missionDrafts:missionState.drafts,labDrafts:bookState.drafts});
    const validatorCode=[
        '<?php',
        "$id = filter_input(INPUT_GET, 'kategoria', FILTER_VALIDATE_INT);",
        '',
        'if ($id === null) {',
        "    echo 'Nie podano kategorii.';",
        '} elseif ($id === false) {',
        "    echo 'Kategoria nie jest liczbą całkowitą.';",
        '} else {',
        "    echo 'Podana liczba: ' . $id;",
        '}',''
    ].join('\n');
    const custom={
        walidacja:{
            why:'Najpierw odczytaj dane ze zwykłego pola. Potem rozróżnij trzy sytuacje: brak pola, pole ma zły typ lub pole ma poprawną liczbę.',
            goal:'Sprawdź numer kategorii odczytany z adresu.',
            task:'Otwórz 08-walidacja.php bez parametru. Następnie dopisz do adresu kolejno ?kategoria=abc, ?kategoria=0 i ?kategoria=2.',
            result:'Bez parametru pojawi się informacja o braku. abc daje błąd, a 0 oraz 2 są poprawnymi liczbami.',
            url:book.url+'lekcja-8-formularze-w-php',files:['08-walidacja.php'],snippets:[{name:'08-walidacja.php',content:validatorCode}]
        },
        require:{
            why:'require uruchamia zawartość pliku połączenia. Jeśli ten zapisuje $db, dalszy kod może go użyć tak, jakby połączenie otwarto w tym samym skrypcie.',
            goal:'Porównaj samodzielny skrypt z wersją korzystającą z osobnego pliku.',
            task:'Pobierz trzy pliki i umieść je w jednym folderze w htdocs. Zaimportuj pracownia_php.sql z paczki ucznia i uruchom liczba_bez_require.php oraz liczba_z_require.php.',
            result:'Obie strony pokazują taką samą liczbę warsztatów.',
            url:book.url+'lekcja-6-polaczenie-z-mysql',
            files:['liczba_bez_require.php','liczba_z_require.php','polaczenie_include.php'],
            snippets:[...lessons.find(x=>x.id===18).examples].sort((a,b)=>Number(b.name.includes('_bez_'))-Number(a.name.includes('_bez_')))
        }
    };
    function sourceFor(u) {
        if(custom[u.source])return custom[u.source];
        const c=book.chapters.find(ch=>ch.slug===u.source);
        const files=u.slug==='lista-tabela'?[...c.files,'09-lista.php']:u.slug==='pierwszy-skrypt'?[...c.files,'cudzyslowy.php']:c.files;
        return {...c,files,snippets:files.map(path=>({name:path.split('/').pop(),content:globalThis.PhpBookFiles[path]}))};
    }
    function merge(data,keep=true){
        if(!data||typeof data!=='object')return;
        for(const u of units){
            for(const [stage] of stages)if(data.progress?.[u.slug]?.[stage]===true)state(u.slug)[stage]=true;
            const source=sourceFor(u);
            for(const file of source.snippets){
                for(const [dest,old,key] of [[bookState.drafts,data.labDrafts,(source.slug||u.slug)+':'+file.name],
                    [missionState.drafts,data.missionDrafts,u.slug+':'+file.name]]){
                    if((!keep||!Object.hasOwn(dest,key))&&typeof old?.[key]==='string')dest[key]=old[key].slice(0,250000);
                }
            }
        }
    }
    merge({progress:load(progressKey),missionDrafts:load(missionKey),labDrafts:load(bookStore)},false);

    document.getElementById('inf-nav').innerHTML=modules.map(([icon,title,list],i)=>
        '<details class="inf-module"'+(i===0?' open':'')+'><summary><span>'+icon+' MODUŁ '+(i+1)+'</span><small>'+e(title)+' · '+list.length+
        (list.length<5?' lekcje':' lekcji')+'</small></summary><div class="inf-coursemap">'+list.map(([slug,label],j)=>
            '<a data-unit="'+slug+'" href="'+to(slug)+'">'+String(j+1).padStart(2,'0')+' · '+e(label)+'</a>').join('')+'</div></details>').join('');
    for(const entry of navigation.querySelectorAll('#inf-nav .inf-module'))entry.addEventListener('toggle',()=>{
        if(entry.open)for(const peer of navigation.querySelectorAll('#inf-nav .inf-module[open]'))if(peer!==entry)peer.open=false;
    });
    function update(){
        document.getElementById('completed-count').textContent=units.filter(u=>done(u)===4).length+' / '+units.length;
        for(const link of navigation.querySelectorAll('[data-unit]')){
            if(done(find(link.dataset.unit))===4)link.dataset.done='true';else delete link.dataset.done;
        }
    }
    function select(unit,page,legacy){
        for(const link of navigation.querySelectorAll('[data-unit]')){
            if(unit?.slug===link.dataset.unit){
                link.setAttribute('aria-current','page');
                link.closest('details').open=true;
                link.closest('.book-supplement').open=true;
            }
            else link.removeAttribute('aria-current');
        }
        for(const link of document.querySelectorAll('.inf-tool-nav a')){
            const key=link.hash.slice(1);
            const active=key==='start'?['start','kurs','podrecznik'].includes(page)||Boolean(legacy&&![15,16].includes(legacy)):
                key==='egzamin'?['egzamin','warianty','przyklady'].includes(page)||legacy===16:
                key==='lekcja-15/laboratorium'?legacy===15:key===page;
            if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
        }
    }
    function resume(){
        const last=load(lastKey);
        const unit=find(last.slug);
        const link=document.getElementById('inf-resume');
        if(!unit||!stages.some(([stage])=>stage===last.stage)||!link)return;
        link.href=to(unit.slug,last.stage);
        link.textContent='Wróć: '+unit.title;
        link.hidden=false;
    }
    const progressHTML=u=>'<b>Postęp: '+done(u)+' / 4</b><progress value="'+done(u)+'" max="4" aria-label="Ukończone etapy"></progress>';
    function mark(u,stage,value){
        state(u.slug)[stage]=value;
        const saved=save(progressKey,progress);
        view.querySelector('.inf-progress').innerHTML=progressHTML(u);
        view.querySelector('[data-inf-stage="'+stage+'"]').dataset.complete=String(value);
        view.querySelector('.inf-save').textContent=saved?'Postęp zapisano w tej przeglądarce.':'Nie udało się zapisać postępu.';
        update();
    }
    const definitions=keys=>'<dl class="inf-definitions">'+keys.map(key=>{
        const [label,definition]=glossary[key];
        return '<div><dt>'+e(label)+'</dt><dd>'+e(definition)+'</dd></div>';
    }).join('')+'</dl>';
    function extra(u){
        const links={
            'pierwszy-skrypt':[
                ['https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-wyswietlanie-z-tablic-w-echo/less-than-greater-than-bez-bledow-jak-uzywac-skrotow-php-i-nie-zgubic-apostrofow','GitBook: skrót echo i apostrofy'],
                ['https://www.php.net/manual/en/language.basic-syntax.phptags.php','Dokumentacja PHP: znaczniki PHP']
            ],
            polaczenie:[['https://www.php.net/manual/en/mysqli-driver.report-mode.php','Dokumentacja PHP: tryby zgłaszania błędów MySQLi']],
            walidacja:[['#przyklady/tekst-w-html','htmlspecialchars() omówione w osobnym przykładzie']],
            select:[
                ['#lekcja-17/teoria','Porównanie metod MySQLi do odczytu wyników'],
                ['https://www.php.net/manual/en/mysqli-result.fetch-all.php','Dokumentacja PHP: mysqli_fetch_all()'],
                ['https://www.php.net/manual/en/mysqli-result.fetch-column.php','Dokumentacja PHP: mysqli_fetch_column()']
            ],
            formularze:[['#warianty/formularz','POST: osobny plik, checkbox i data'],['#warianty/szukaj','Wyszukiwanie i filtrowanie'],['#warianty/koszyk','Ilość i kwota']],
            'lista-tabela':[['#przyklady/tabela','Tabela warsztatów'],['#warianty/agregaty','JOIN, grupowanie, średnia i liczba rekordów']],
            modyfikacja:[['#przyklady/zapis','INSERT z formularza i parametry zapytania'],['#warianty/korekta','Edytuj i usuń jeden rekord']],
            szczegoly:[
                ['https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-dynamiczna-lista-odnosniki-get-i-obrazy-z-bazy-danych/czesc-1-index.php-lista-aktorow','GitBook: lista aktorów'],
                ['https://zstk.gitbook.io/technik-informatyk-inf.03/lekcja-11-dynamiczna-lista-odnosniki-get-i-obrazy-z-bazy-danych/czesc-2-aktor.php-szczegoly','GitBook: szczegóły aktora'],
                ['#warianty/katalog','Podobny wzorzec egzaminacyjny: katalog']
            ],
            sesje:[['#warianty/panel','Logowanie, sesja, panel i wylogowanie']]
        }[u.slug]||[];
        return links.length?'<details class="full-exercise"><summary>Przykłady dodatkowe i warianty</summary><ul>'+links.map(([href,label])=>
            '<li>'+(href.startsWith('https:')?external(href,label):'<a href="'+href+'">'+e(label)+'</a>')+'</li>').join('')+'</ul></details>':'';
    }
    const examples=globalThis.PhpInfExamples || {};
    const extraQuiz=globalThis.PhpExtraQuiz || {};
    function examplesPanel(u){
        const items=examples[u.slug];
        if(!items?.length)return '';
        const titles={
            'pierwszy-skrypt':'Dwa zapisy: <?php echo i <?=',
            polaczenie:'Pełne skrypty: połączenie i diagnostyka',
            select:'Pełne skrypty: porównaj sposoby odczytu',
            szczegoly:'Trzy pliki: rekord → galeria → szczegóły'
        };
        const what={
            'pierwszy-skrypt':'Otwórz oba pliki przez localhost. Zobacz, że wynik jest ten sam. Skrót <?= nie wymaga short_open_tag. Nie myl go z <?, którego tu nie używamy. Przy wypisywaniu tekstu z formularza lub bazy dalej potrzebne jest htmlspecialchars().',
            polaczenie:'Zaimportuj sklep.sql. Na początek wybierz mysqli_connect() z try/catch albo świadomy wariant ze sprawdzaniem false. Nie mieszaj tych trybów w jednym skrypcie. Osobno sprawdź: czy połączenie powstało, czy zapytanie się wykonało i czy poprawny wynik ma rekordy.',
            select:'Zaimportuj sklep.sql raz. Każdy skrypt ma własne połączenie i własne zapytanie. Porównuj te same produkty; zmienia się sposób pobierania danych, a nie baza. Zacznij od fetch_assoc, kolejne funkcje potraktuj jako porównanie.',
            szczegoly:'Zaimportuj 11-kino/kino.sql i zachowaj strukturę folderów z ZIP. Zrób trzy krótkie próby po kolei; nie zaczynaj od pisania całej galerii.'
        };
        return '<section class="inf-code-examples" aria-labelledby="inf-code-examples"><h3 id="inf-code-examples">'+e(titles[u.slug])+'</h3><p>'+
            e(what[u.slug])+'</p><div class="actions">'+pack+'</div>'+items.map(item=>
                '<details class="practice-solution"><summary>'+e(item.title)+'</summary><p><strong>Plik:</strong> <code>'+
                e(item.filename)+'</code></p><p>'+e(item.summary)+'</p><p class="inf-exam-tip"><strong>Sprawdź:</strong> '+e(item.result)+'</p>'+
                '<pre><code class="language-php">'+e(globalThis.PhpBookFiles[item.filename])+'</code></pre></details>').join('')+'</section>';
    }
    function actorFlow(){
        return '<section class="inf-code-examples" aria-labelledby="inf-flow-title"><h3 id="inf-flow-title">Prześledź jednego aktora</h3>'+
            '<ol class="inf-actor-flow"><li><strong>Wiersz SELECT</strong><br><code>id_aktora = 1</code> i <code>plik_awatara = lena.svg</code>. Funkcja fetch_assoc daje dostęp do kolumn po ich nazwach.</li>'+
            '<li><strong>Dwa adresy, dwie role</strong><br><code>href="aktor.php?id=1"</code> otwiera szczegóły po kliknięciu. <code>src="obrazy/lena.svg"</code> pobiera plik ze zdjęciem. W bazie nie ma samego zdjęcia.</li>'+
            '<li><strong>Odbiór parametru</strong><br><code>filter_input(INPUT_GET, \'id\', FILTER_VALIDATE_INT)</code> sprawdza typ. Identyfikator po stronie SQL to kolumna <code>id_aktora</code>, ale parametr w adresie nazywa się <code>id</code>.</li>'+
            '<li><strong>Zapytanie o jedną osobę</strong><br><code>WHERE id_aktora = 1</code> wybiera rekord. Brak rekordu to co innego niż błędny parametr. Nie doklejaj do SQL surowego tekstu z adresu.</li>'+
            '<li><strong>Sprawdź plik obrazu</strong><br><code>__DIR__</code> wskazuje folder skryptu; <code>is_file()</code> sprawdza plik na dysku. <code>src</code> potrzebuje adresu względnego, nie ścieżki z dysku. Brakujący plik zastąpi ilustracja domyślna.</li></ol>'+
            '<p class="muted">Próba: otwórz zdjęcie Leny samym adresem <code>obrazy/lena.svg</code>. Jeśli to nie działa, popraw folder lub nazwę pliku, zanim zmienisz SQL.</p></section>';
    }

    const theoryNotes={
        walidacja:'W podanej linii INPUT_GET oznacza dane z adresu, kategoria to nazwa po znaku ?, a FILTER_VALIDATE_INT sprawdza typ. Poprawna liczba nie gwarantuje jeszcze, że kategoria istnieje w bazie.',
        select:'Jedną pozycję możesz odczytać bez pętli. Jeśli ma być wiele pozycji, while odczyta kolejne rekordy.',
        szczegoly:'plik_awatara przechowuje nazwę pliku. basename() zostawia samą nazwę, a rawurlencode() koduje znaki do adresu.',
        formularze:'Najpierw opanuj wysyłanie i odbieranie danych. Funkcję htmlspecialchars() rozkładamy osobno w lekcji o walidacji.',
        polaczenie:'Baza w paczce nazywa się sklep_gitbook_inf03, żeby nie nadpisać Twojej bazy sklep. Blok try/catch zamienia błąd połączenia na krótki komunikat.',
        modyfikacja:'Ćwiczenie używa ustalonego rekordu 900. Do formularza z tekstem użytkownika stosuj parametry zapytania, a nie sklejanie danych z tekstem SQL.'
    };
    const explain = globalThis.PhpExplain;
    function guidePanel(u){
        const guide=explain.lessons[u.slug];
        const fragments=['select','lista-tabela','modyfikacja','require','szczegoly'];
        return '<section class="inf-breakdown" aria-labelledby="inf-breakdown-title"><p class="eyebrow">ROZŁÓŻ KOD NA CZĘŚCI</p>'+
            '<h3 id="inf-breakdown-title">'+e(guide.title)+'</h3>'+
            (fragments.includes(u.slug)?'<p class="muted">To fragment do czytania. Pełny plik z połączeniem lub drugą częścią przykładu jest w laboratorium.</p>':'')+
            '<pre><code class="language-'+(['formularze','lista-tabela','szczegoly'].includes(u.slug)?'html':'php')+'">'+e(guide.code)+'</code></pre>'+
            '<ol class="inf-line-guide">'+guide.rows.map(([piece,description])=>
                '<li><code>'+e(piece)+'</code><p>'+e(description)+'</p></li>').join('')+'</ol>'+
            '<p class="inf-exam-tip"><strong>Co dostaniesz:</strong> '+e(guide.expected)+'</p>'+
            '<details class="full-exercise"><summary>Przewidź wynik i sprawdź się</summary><p>'+e(guide.prompt)+
            '</p><details class="inf-reveal"><summary>Pokaż odpowiedź i powód</summary><p>'+e(guide.answer)+'</p></details></details></section>';
    }
    function quotesPanel(){
        return '<section class="inf-breakdown inf-quotes" id="cudzyslowy" tabindex="-1" aria-labelledby="inf-quotes-title">'+
            '<p class="eyebrow">ZANIM PRZEJDZIESZ DALEJ</p><h3 id="inf-quotes-title">Cudzysłowy, apostrofy i echo od zera</h3>'+
            '<p>W każdej próbie zaczynamy od <code>$imie = &apos;Anna&apos;;</code>. W kodzie używaj prostych znaków <code>&apos;</code> i <code>"</code> z klawiatury, nie drukarskich „ ”.</p>'+
            '<ol class="inf-quote-list">'+explain.quotes.map(([title,snippet,out,reason])=>
                '<li><h4>'+e(title)+'</h4><pre><code class="language-php">'+e(snippet)+'</code></pre>'+
                '<p class="inf-quote-output"><strong>Na stronie:</strong> '+e(out)+'</p><p><strong>Dlaczego?</strong> '+e(reason)+'</p></li>').join('')+'</ol>'+
            '<h4>Ten sam nagłówek w dwóch zapisach</h4><pre><code class="language-html">'+e([
                '<h1><?php echo $imie; ?></h1>',
                '<h1><?= $imie ?></h1>'
            ].join('\n'))+'</code></pre><p>Wybierz jedną z tych linii. Obie dadzą nagłówek Anna. W pierwszej <code>&lt;?php</code> otwiera blok, <code>echo</code> wypisuje wartość, <code>;</code> kończy instrukcję, a <code>?&gt;</code> wraca do HTML. W drugiej <code>&lt;?=</code> zawiera już echo, dlatego nie wpisujesz go drugi raz.</p>'+
            '<details class="full-exercise"><summary>Najczęstsze problemy z cudzysłowami</summary><ul>'+
            '<li>Widać napis <code>$imie</code>? Sprawdź, czy zmienna nie jest zamknięta w apostrofach. Użyj podwójnych cudzysłowów albo połącz napis i zmienną kropką.</li>'+
            '<li>Imię przykleiło się do poprzedniego słowa? Spacja musi być w napisie. Kropka nie dodaje odstępu.</li>'+
            '<li>PHP zgłasza błąd składni? Sprawdź pary znaków i średnik. Skopiowane drukarskie „ ” zamień na proste znaki z klawiatury.</li></ul></details>'+
            '<p class="inf-exam-tip"><strong>Na egzaminie:</strong> Najpierw proste echo dla tekstu albo zmiennej. Do krótkiego wstawienia wartości w gotowy HTML użyj <code>&lt;?= … ?&gt;</code>. Warunki, pętle i polecenia SQL zapisuj w zwykłym bloku <code>&lt;?php</code>. Tekst z formularza lub bazy wyświetlaj po zakodowaniu dla kontekstu HTML.</p>'+
            '<p><a class="action" href="'+to('pierwszy-skrypt','laboratorium')+'">Otwórz laboratorium i wybierz cudzyslowy.php →</a></p>'+
            '<p>'+external(explain.source,'GitBook ZSTK: Cudzysłowy w PHP')+' · '+external('https://www.php.net/manual/en/language.types.string.php','Dokumentacja PHP: tekst')+'</p></section>';
    }

    const flow=globalThis.PhpLabFlow;
    function workspace(u,s,stage,launch){
        const lab=stage==='laboratorium';
        const setup=launch.archive==='Pliki_ucznia_PHP_INF03.zip' ?
            'Utwórz folder <code>'+e(flow.windowsPath(launch.base))+'</code> i pobierz do niego wszystkie trzy pliki PHP z edytora. W ZIP-ie znajdziesz bazę warsztatów.' :
            launch.archive ? 'Rozpakuj folder <code>gitbook-php</code> z ZIP do <code>C:\\xampp\\htdocs</code>. Zachowaj podfoldery i nazwy plików.' :
            'Pobierz plik z edytora i zapisz go w folderze <code>'+e(flow.windowsPath(launch.base))+'</code>. Jeśli go nie ma, utwórz go.';
        const download=launch.archive?'<a class="action" href="'+launch.archive+'" download>'+
            (u.slug==='require'?'Pobierz bazę warsztatów (ZIP)':'Pobierz pliki i bazy ZIP')+'</a>':'';
        const address=flow.localURL(launch.entry);
        return '<div class="inf-workspace inf-workspace-steps">'+
            '<section class="inf-instruction" aria-labelledby="inf-trial"><p class="eyebrow">'+
            (lab?'URUCHOM → ZMIEŃ → SPRAWDŹ':'TERAZ TWOJA KOLEJ')+'</p><h3 id="inf-trial">'+(lab?'Pierwsza próba':'Polecenie w stylu INF.03')+
            '</h3><p>'+e(lab?s.task:u.mission)+'</p><p><strong>Zacznij od:</strong> <code>'+e(s.files[0])+'</code>.</p>'+
            '<details class="inf-prep"'+(lab&&['pierwszy-skrypt','polaczenie'].includes(u.slug)?' open':'')+'><summary>Przygotowanie XAMPP i potrzebne pliki</summary><ol>'+
            '<li>'+setup+'</li><li>Uruchom <strong>Apache</strong>'+(launch.importSQL?' oraz <strong>MySQL</strong>. Zaimportuj <code>'+e(launch.importSQL)+'</code> w phpMyAdmin.':'. Do tej próby baza nie jest potrzebna.')+
            '</li><li>Po zapisaniu plików otwórz <a href="'+e(address)+'" target="_blank" rel="noopener noreferrer">'+e(address)+'</a>.</li></ol>'+
            (s.sql?'<details><summary>Pokaż SQL do importu</summary><pre><code class="language-sql">'+e(globalThis.PhpBookFiles[s.sql])+'</code></pre></details>':'')+
            '</details>'+(download?'<div class="actions">'+download+'</div>':'')+
            (lab?'':'<p class="muted">Szkic misji zapisuje się osobno od laboratorium.</p>')+'</section>'+
            '<aside class="inf-result"><p class="eyebrow">WYNIK I KONTROLA</p><h3>Co ma się pojawić?</h3><p>'+
            e(lab?s.result:u.expected)+'</p><details class="inf-troubleshoot"><summary>Utknąłem: znajdź swój objaw</summary><dl>'+
            launch.checks.map(([name,fix])=>'<dt>'+e(name)+'</dt><dd>'+e(fix)+'</dd>').join('')+'</dl></details></aside>'+
            '<div class="inf-editor-area"><div id="inf-launched-file" class="inf-launched-file" aria-live="polite"></div><div id="editor-mount"></div></div></div>';
    }

    function mountWorkspace(u,s,stage,launch){
        const lab=stage==='laboratorium';
        mountEditor(s.snippets,lab?(s.slug||u.slug):u.slug,lab?bookState:missionState,persist,{
            onFileChange(file){
                const current=launch.files[file.name];
                const entry=launch.entryOnly.includes(file.name)?launch.entry:current;
                const address=flow.localURL(entry);
                const note=document.getElementById('inf-launched-file');
                note.innerHTML='<p><strong>Zapisz wybrany plik jako:</strong> <code>'+e(flow.windowsPath(current))+'</code></p>'+
                    '<p><strong>'+(entry===current?'Otwórz po zapisaniu:':'Zacznij od pliku głównego:')+'</strong> <a href="'+e(address)+'" target="_blank" rel="noopener noreferrer">'+
                    e(address)+'</a></p><p class="muted">Pobierz kod z edytora, podmień plik w htdocs i odśwież jego adres. Nie otwieraj pobranej kopii dwuklikiem.</p>';
            },
            onDownload(file){
                return 'Plik gotowy do pobrania. Zapisz go jako '+flow.windowsPath(launch.files[file.name])+'; usuń dopisek (1), jeśli przeglądarka go doda.';
            }
        });
    }

    function render(u,stage){
        save(lastKey,{slug:u.slug,stage});
        const s=sourceFor(u), index=units.indexOf(u), stageIndex=stages.findIndex(([key])=>key===stage), after=stages[stageIndex+1], next=units[index+1];
        view.innerHTML='<section class="lesson-path inf-lesson" aria-label="Wybrana lekcja"><div class="inf-path-top"><div><p class="inf-pill">MODUŁ '+
            (u.index+1)+' · LEKCJA '+(index+1)+'</p>'+heading(u.title)+'<p>'+e(s.goal)+'</p></div><div class="inf-progress">'+progressHTML(u)+
            '</div></div><nav class="inf-stage-nav" aria-label="Etapy bieżącej lekcji">'+stages.map(([key,icon,label,sub],i)=>
            '<a href="'+to(u.slug,key)+'" data-inf-stage="'+key+'" data-complete="'+Boolean(state(u.slug)[key])+'"'+
            (key===stage?' aria-current="page"':'')+'><span class="stage-icon" aria-hidden="true">'+icon+'</span><span class="stage-copy"><b>'+(i+1)+'. '+label+
            '</b><small>'+sub+'</small></span></a>').join('')+'</nav></section><section class="panel inf-unit-panel" aria-label="Treść lekcji">'+
            '<p class="inf-pill">ETAP '+(stageIndex+1)+' · '+stages[stageIndex][2].toUpperCase()+'</p><div id="inf-stage-body"></div><div class="inf-controls">'+
            (stage!=='quiz'?'<label><input id="inf-mark" type="checkbox"'+(state(u.slug)[stage]?' checked':'')+'> '+
                (stage==='teoria'?'Rozumiem podstawy':stage==='laboratorium'?'Wynik sprawdzony w XAMPP':'Misja wykonana i sprawdzona w XAMPP')+'</label>':'')+
            '<a class="action primary" href="'+(after?to(u.slug,after[0]):next?to(next.slug):'#egzamin')+'">'+
            (after?after[2]:next?'Następna lekcja':'Egzamin próbny')+' →</a></div><p class="save-status inf-save" role="status"></p></section>';
        const body=document.getElementById('inf-stage-body');
        if(stage==='teoria')body.innerHTML='<div class="inf-theory reading">'+
            (u.slug==='pierwszy-skrypt'?'<p class="inf-primary-jump"><a href="'+to(u.slug,'teoria')+'/cudzyslowy">Przejdź do cudzysłowów, apostrofów i echo ↓</a></p>':'')+
            '<h3>Co warto zapamiętać</h3>'+definitions(u.terms)+
            '<p class="inf-exam-tip"><strong>Jak to rozpoznać w arkuszu?</strong> '+e(u.exam)+'</p><p>'+e(s.why)+'</p>'+
            guidePanel(u)+(u.slug==='pierwszy-skrypt'?quotesPanel():'')+(u.slug==='szczegoly'?actorFlow():'')+(theoryNotes[u.slug]?'<p>'+e(theoryNotes[u.slug])+'</p>':'')+examplesPanel(u)+extra(u)+'<p>'+external(s.url,'Przeczytaj więcej w GitBooku ZSTK')+'</p></div>';
        else if(stage==='quiz'){
            const questions=[[u.question,u.choices,u.answer,u.feedback],...(extraQuiz[u.slug]||[])];
            const pass=Math.ceil(questions.length*.8);
            body.innerHTML='<h3>Sprawdź wiedzę</h3><p>Odpowiedz na '+questions.length+
                ' pytań. Etap zaliczysz od '+pass+' poprawnych odpowiedzi. Po sprawdzeniu zobaczysz wyjaśnienie do każdego pytania.</p>'+
                '<form id="inf-quiz">'+questions.map(([question,choices],q)=>
                    '<fieldset><legend>'+ (q+1) +'. '+e(question)+'</legend>'+
                    choices.map((choice,i)=>'<label class="inf-option"><input name="odpowiedz-'+q+'" type="radio" value="'+i+'" required> '+
                    e(choice)+'</label>').join('')+'<p class="inf-question-feedback" data-feedback="'+q+'" hidden></p></fieldset>').join('')+
                '<button type="submit">Sprawdź odpowiedzi</button><p class="inf-feedback" role="status" tabindex="-1"></p></form>';
            body.querySelector('form').addEventListener('submit',event=>{
                event.preventDefault();
                const data=new FormData(event.currentTarget);
                let score=0;
                for(const [q,[question,choices,answer,feedback]] of questions.entries()){
                    const selected=data.get('odpowiedz-'+q);
                    const correct=selected!==null && Number(selected)===answer;
                    if(correct)score++;
                    const item=body.querySelector('[data-feedback="'+q+'"]');
                    item.textContent=(correct?'Dobrze. ':'Poprawna odpowiedź: '+choices[answer]+'. ')+feedback;
                    item.dataset.correct=String(correct);item.hidden=false;
                }
                const passed=score>=pass;
                const status=body.querySelector('.inf-feedback');
                status.textContent='Wynik: '+score+' / '+questions.length+(passed?' · Etap zaliczony.':' · Przejrzyj wyjaśnienia i spróbuj ponownie.');
                status.focus({preventScroll:true});
                if(passed)mark(u,'quiz',true);
            });
        }else{
            const launch=flow.plan(u.slug,s);
            body.innerHTML=workspace(u,s,stage,launch);
            mountWorkspace(u,s,stage,launch);
        }
        document.getElementById('inf-mark')?.addEventListener('change',ev=>mark(u,stage,ev.currentTarget.checked));
    }
    function showGlossary(){
        const keys=Object.keys(glossary).sort((a,b)=>glossary[a][0].localeCompare(glossary[b][0],'pl'));
        view.innerHTML='<section class="panel" aria-labelledby="view-heading">'+heading('Słownik PHP · INF.03')+
            '<p>Znajdź termin z polecenia lub z kodu. Każde hasło odsyła do lekcji, w której go użyjesz.</p>'+
            '<label for="inf-search">Szukaj hasła</label><input id="inf-search" type="search" placeholder="np. rekord, GET, fetch_assoc">'+
            '<p id="inf-search-status" class="muted" role="status"></p><div id="inf-terms" class="inf-terms"></div></section>';
        const fold=input=>input.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('ł','l');
        const search=document.getElementById('inf-search');
        const refresh=()=>{
            const query=fold(search.value.trim());
            const found=keys.filter(key=>fold(glossary[key].join(' ')).includes(query));
            document.getElementById('inf-search-status').textContent=found.length?'Hasła: '+found.length:'Nie znaleziono hasła.';
            document.getElementById('inf-terms').innerHTML=found.map(key=>{
                const [label,definition]=glossary[key], u=units.find(v=>v.terms.includes(key));
                return '<article><h3>'+e(label)+'</h3><p>'+e(definition)+'</p>'+
                    (u?'<a href="'+to(u.slug)+'">Lekcja: '+e(u.title)+' →</a>':'')+'</article>';
            }).join('');
        };
        search.addEventListener('input',refresh);refresh();
    }
    function showExam(){
        view.innerHTML='<section class="panel" aria-labelledby="view-heading">'+heading('Egzamin próbny INF.03')+
            '<p>Otwórz pełne polecenie po przećwiczeniu pojedynczych skryptów. Pracuj w XAMPP i porównaj efekt z wymaganiami arkusza. To autorski trening części PHP, nie oficjalny arkusz CKE.</p>'+
            '<div class="practice-grid"><a class="practice-card" href="#lekcja-16/laboratorium"><strong>Arkusz: Szkolna wypożyczalnia</strong><span>Połącz HTML, formularz, PHP i MySQL.</span></a>'+
            '<a class="practice-card" href="#warianty"><strong>Warianty egzaminacyjne</strong><span>10 wzorców m.in. dla filtrów, dat, raportów, plików TXT i logowania.</span></a>'+
            '<a class="practice-card" href="#lekcja-15/laboratorium"><strong>Napraw kod</strong><span>Znajdź i popraw typowe błędy z egzaminu.</span></a></div>'+
            '<p>'+external('https://bip.cke.gov.pl/attachments/download/8553','Informator CKE INF.03')+'</p></section>';
    }
    const fromBook=slug=>({start:'pierwszy-skrypt',wyswietlanie:'lista-tabela',lista:'lista-tabela',tabela:'lista-tabela',
        echo:'funkcje-tablice',aktorzy:'szczegoly'})[slug]||slug;
    const skillGroups=[
        ['Pierwszy skrypt i zmienne',['pierwszy-skrypt','zmienne']],
        ['Warunki i pętle',['warunki','petle']],
        ['Funkcje i tablice',['funkcje-tablice']],
        ['Formularze i walidacja',['formularze','walidacja']],
        ['Połączenie z bazą i SELECT',['polaczenie','select']],
        ['Wyświetlanie danych i szczegóły',['lista-tabela','szczegoly']],
        ['Modyfikacja danych',['modyfikacja']],
        ['Dodatki: require, ciasteczka i sesje',['require','ciasteczka','sesje']]
    ];
    function skillCard(title,count,total,caption,links,details=''){
        const percent=Math.round(count/total*100);
        return '<article class="php-skill-card"><h3>'+e(title)+'</h3>'+
            '<div class="php-skill-meter" role="progressbar" aria-label="'+e(title)+'" aria-valuenow="'+percent+
            '" aria-valuemin="0" aria-valuemax="100"><span style="width:'+percent+'%"></span></div>'+
            '<p>'+e(caption)+': <strong>'+percent+'%</strong> <span>('+count+'/'+total+')</span></p>'+
            details+links+'</article>';
    }
    function progressCards(activity){
        const groups=skillGroups.map(([title,slugs])=>{
            const lessons=slugs.map(find);
            const completed=lessons.reduce((sum,u)=>sum+done(u),0);
            const links='<details><summary>Pokaż ćwiczenia ('+lessons.length+')</summary><ul>'+lessons.map(u=>{
                const next=stages.find(([stage])=>!state(u.slug)[stage])?.[0]||'teoria';
                return '<li><a href="'+to(u.slug,next)+'">'+e(u.title)+'</a> <span>· '+done(u)+'/'+stages.length+'</span></li>';
            }).join('')+'</ul></details>';
            return skillCard(title,completed,lessons.length*stages.length,'Postęp etapów',links);
        });
        return groups.concat(activity.map(({title,count,total,href,label})=>skillCard(
            title,count,total,'Sprawdzone w XAMPP','<a class="php-skill-link" href="'+e(href)+'">'+e(label)+' →</a>',
            '<p class="php-skill-note">Samoocena, bez automatycznych testów.</p>'
        ))).join('');
    }
    return {find,to,fromBook,stages,update,select,render,resume,showGlossary,showExam,progressCards,merge,persist,exportData};
};
