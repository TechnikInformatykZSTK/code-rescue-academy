(() => {
    'use strict';

    const groups = globalThis.PhpCourse;
    const lessons = groups.flatMap(group => group.lessons);
    const practice = globalThis.PhpPractice;
    const book = globalThis.PhpBook;
    const bookRoute = chapter => '#podrecznik/' + chapter.slug;
    const bookFor = id => book.chapters.find(chapter => chapter.labs.some(([lab]) => id === lab));
    const bookPack = 'Cwiczenia_PHP_GitBook_INF03.zip';
    const bookStore = 'code_rescue_php_gitbook_drafts_v1';
    const bookState = {drafts:Object.create(null)};
    const pageTitles = {
        podrecznik: 'Ćwiczenie z GitBooka', kurs:'Lekcja PHP', slownik:'Słownik INF.03', egzamin:'Egzamin próbny INF.03',
        start: 'Start PHP',
        przyklady: 'Przykłady INF.03',
        warianty: 'Warianty egzaminacyjne PHP',
        postepy: 'Postępy PHP',
        materialy: 'Materiały PHP'
    };
    const stages = [
        ['teoria', 'Krótka teoria'],
        ['laboratorium', 'Ćwiczenie'],
        ['quiz', 'Quiz'],
        ['misje', 'Misje dodatkowe']
    ];
    const storeKey = 'code_rescue_academy_php_v1';
    const format = 'CODE_RESCUE_PHP_v1';
    const levelNames = ['Podstawowy', 'Średni', 'Trudny'];
    const view = document.getElementById('view');
    const navigation = document.getElementById('course-navigation');
    const mobileNavigation = document.getElementById('navigation');
    const mobile = matchMedia('(max-width: 690px)');
    let records = {};
    let canSave = true;
    let previousLesson;
    const escape = value => String(value).replace(/[&<>"']/g, symbol => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    })[symbol]);
    const to = (id, stage = 'teoria') => '#lekcja-' + id + '/' + stage;
    const record = id => records[id] ??= {levels:[], drafts:{}};
    const missionCount = data => data.levels.filter(Boolean).length;
    const isComplete = (id, data) => Boolean(data.theory && data.lab && (id !== 16 || missionCount(data) === 3));

    function decode(value) {
        if (!value || value.format !== format || !value.lessons ||
            typeof value.lessons !== 'object' || Array.isArray(value.lessons)) {
            throw new Error('Wybierz plik postępów wyeksportowany z modułu PHP.');
        }
        const result = {};
        for (const [key, source] of Object.entries(value.lessons)) {
            const lesson = lessons[Number(key) - 1];
            if (!lesson || String(lesson.id) !== key || !source || typeof source !== 'object') continue;
            const drafts = {};
            for (const [fileKey, code] of Object.entries(source.drafts ?? {})) {
                const [area, name] = fileKey.split(':');
                const options = area === 'lab' ? lesson.examples : lesson.missions[Number(area)]?.files;
                if (typeof code === 'string' && code.length <= 250000 && options?.some(file => file.name === name)) {
                    drafts[fileKey] = code;
                }
            }
            result[key] = {
                theory:source.theory === true,
                lab:source.lab === true,
                quiz:source.quiz === true,
                levels:levelNames.map((_, i) => source.levels?.[i] === true),
                drafts
            };
        }
        return result;
    }

    try {
        const oldBook = JSON.parse(localStorage.getItem(bookStore) || '{}');
        for (const chapter of book.chapters) {
            for (const name of chapter.files) {
                const key = chapter.slug + ':' + name.split('/').pop();
                if (typeof oldBook?.[key] === 'string') bookState.drafts[key] = oldBook[key].slice(0,250000);
            }
        }
        const saved = localStorage.getItem(storeKey);
        if (saved) records = decode(JSON.parse(saved));
    } catch {
        canSave = false;
    }

    function save() {
        try {
            localStorage.setItem(storeKey, JSON.stringify({format, lessons:records}));
            canSave = true;
        } catch {
            canSave = false;
        }
        updateCount();
        return canSave;
    }

    function updateCount() {
        infUI.update();
        for (const link of navigation.querySelectorAll('[data-lesson]')) {
            const id = Number(link.dataset.lesson);
            link.querySelector('.number-status').textContent = records[id] && isComplete(id, records[id]) ? '✓' : String(id).padStart(2, '0');
        }
        for (const [index, group] of groups.entries()) {
            const total = group.lessons.filter(({id}) => records[id] && isComplete(id, records[id])).length;
            document.getElementById('group-count-' + index).textContent = total + '/' + group.lessons.length;
        }
    }

    function download(name, content, type = 'text/plain;charset=utf-8') {
        const object = URL.createObjectURL(new Blob([content], {type}));
        const link = document.createElement('a');
        link.href = object;
        link.download = name;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(object), 2000);
    }

    document.getElementById('groups').innerHTML = groups.map((group, index) =>
        '<details class="course-group"><summary>' + escape(group.name) + ' <small id="group-count-' + index + '"></small></summary>' +
        group.lessons.map(lesson => '<a class="lesson-link" data-lesson="' + lesson.id +
            '" href="' + to(lesson.id) + '"><span class="lesson-num number-status"></span> ' +
            escape(lesson.title) + (lesson.extra ? ' <span class="optional-badge">Dodatkowe</span>' : '') + '</a>' ).join('') + '</details>'
    ).join('');

    const bookRanges = [
        ['Podstawy PHP',0,5],
        ['MySQL i formularze',5,8],
        ['Wyświetlanie i modyfikacja danych',8,14],
        ['Ciasteczka i sesje',14,16]
    ];
    document.getElementById('book-nav').innerHTML = bookRanges.map(([title,start,end]) =>
        '<details class="course-group"><summary>' + escape(title) + '</summary>' +
        book.chapters.slice(start,end).map(chapter =>
            '<a class="lesson-link" data-chapter="' + chapter.slug + '" href="' + bookRoute(chapter) + '">' +
            '<span class="lesson-num">' + escape(chapter.number) + '</span>' + escape(chapter.title) + '</a>').join('') +
        '</details>').join('');

    const infUI = globalThis.PhpInfView({view,navigation,book,lessons,bookState,bookStore,mountEditor,escape});

    function route() {
        const hash = location.hash.slice(1);
        const [page, exampleId, section, fragment] = hash.split('/');
        if (page==='kurs') {
            const unit=infUI.find(exampleId);
            return unit ? {page,unit,stage:infUI.stages.some(([key])=>key===section)?section:'teoria', fragment} : {page:'start'};
        }
        if (page==='podrecznik' && !['lista','wyswietlanie','echo'].includes(exampleId)) {
            const unit=infUI.find(infUI.fromBook(exampleId));
            return unit ? {page:'kurs',unit,stage:'laboratorium'} : {page:'start'};
        }
        if (Object.hasOwn(pageTitles, page)) return {page, exampleId};
        const match = hash.match(/^lekcja-(\d{1,2})(?:\/(teoria|laboratorium|quiz|misje)(?:\/([1-3]))?)?$/);
        const lesson = lessons[Number(match?.[1]) - 1];
        if (!lesson) return {page:'start'};
        const stage = match?.[2] ?? 'teoria';
        const level = Math.min(Number(match?.[3] ?? '1') - 1, Math.max(lesson.missions.length - 1, 0));
        return {lesson, stage, level};
    }

    function setFocus(scroll) {
        const heading = view.querySelector('#view-heading');
        heading.focus({preventScroll:true});
        if (scroll) document.getElementById('lesson-content').scrollIntoView({block:'start'});
    }

    function render(focus = false) {
        const current = route();
        infUI.select(current.unit,current.page,current.lesson?.id);
        const visibleChapter = current.lesson ? bookFor(current.lesson.id)?.slug : current.page === 'podrecznik' ? current.exampleId : null;
        for (const link of navigation.querySelectorAll('#groups a, #book-nav a')) {
            const active = link.dataset.chapter ? link.dataset.chapter === visibleChapter : link.dataset.lesson ?
                Number(link.dataset.lesson) === current.lesson?.id : link.hash === '#' + current.page;
            if (active) {
                link.setAttribute('aria-current', 'page');
                if (link.dataset.chapter || current.lesson?.id !== previousLesson) {
                    const group = link.closest('.course-group');
                    if (group) group.open = true;
                    const legacy = link.closest('.legacy-nav');
                    if (legacy) legacy.open = true;
                }
            } else {
                link.removeAttribute('aria-current');
            }
        }
        previousLesson = current.lesson?.id;
        if (current.page === 'start') {
            view.replaceChildren(document.getElementById('course-start').content.cloneNode(true));
        } else if (current.page==='kurs') infUI.render(current.unit,current.stage);
        else if (current.page==='slownik') infUI.showGlossary();
        else if (current.page==='egzamin') infUI.showExam();
        else if (current.page === 'podrecznik') showBook(current.exampleId);
        else if (current.page === 'przyklady') showPractice(current.exampleId);
        else if (current.page === 'warianty') showExamVariants(current.exampleId);
        else if (current.page === 'postepy') showProgress();
        else if (current.page === 'materialy') showMaterials();
        else showLesson(current);
        document.title = (current.unit ? 'PHP · ' + current.unit.title : current.lesson ? 'PHP · ' + current.lesson.title : pageTitles[current.page]) +
            ' | CODE RESCUE Academy';
        decorateCode(view);
        updateCount();
        const focusQuotes = current.unit?.slug === 'pierwszy-skrypt' && current.stage === 'teoria' && current.fragment === 'cudzyslowy';
        if (focusQuotes) {
            const topic = document.getElementById('cudzyslowy');
            topic.focus({preventScroll:true});
            topic.scrollIntoView({block:'start'});
        } else if (focus) setFocus(true);
    }

    function heading(title) {
        return '<h2 id="view-heading" tabindex="-1">' + escape(title) + '</h2>';
    }

    const bookExternal = (url, label) => '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' +
        escape(label) + ' ↗</a>';
    const bookDownload = '<a class="action" href="' + bookPack + '" download>Pobierz pliki i bazy ZIP</a>';

    function bookIndex() {
        return bookRanges.map(([title,start,end]) => '<div class="book-index-group"><h3>' + escape(title) + '</h3><ul>' +
            book.chapters.slice(start,end).map(chapter => '<li><a href="' + bookRoute(chapter) + '">' +
                escape(chapter.number + '. ' + chapter.title) + '</a></li>').join('') + '</ul></div>').join('');
    }

    function showBook(slug) {
        const chapter = book.chapters.find(entry => entry.slug === slug);
        if (!chapter) {
            view.innerHTML = '<section class="panel" aria-labelledby="view-heading">' + heading('Ćwiczenia do GitBooka') +
                '<p>Wybierz ten sam temat, który masz otwarty w podręczniku. Niektóre tematy mają w GitBooku ten sam numer, dlatego sprawdź też tytuł.</p>' +
                '<div class="actions">' + bookDownload + '</div><div class="book-index">' + bookIndex() + '</div></section>';
            return;
        }
        const position = book.chapters.indexOf(chapter);
        const previous = book.chapters[position - 1];
        const next = book.chapters[position + 1];
        const files = chapter.files.map(path => ({name:path.split('/').pop(), content:globalThis.PhpBookFiles[path]}));
        const optional = chapter.labs.concat(chapter.links.map(item => [item.href,item.label]));
        const extraDetail = {
            polaczenie: 'Blok try/catch pokazuje uczniowi krótki komunikat, gdy PHP zgłosi problem przy łączeniu. Na początku zmieniaj tylko ostatni argument funkcji. Nazwa sklep_gitbook_inf03 zastępuje sklep, żeby przykładowa baza nie nadpisywała Twojej.',
            select: 'Najpierw przeczytaj linię z SQL. W while zmienna $rekord dostaje za każdym razem inną tablicę. htmlspecialchars() dotyczy tylko wyświetlanego tekstu, nie zmienia SELECT; jego osobne omówienie znajdziesz w linku pod edytorem.',
            formularze: 'Zamień wszystkie trzy wystąpienia $_POST w odbior.php. is_string() odróżnia jedną wartość tekstową od tablicy. htmlspecialchars() na końcu traktuje imię jako tekst, a nie HTML; nie zmienia tego, co przyszło z formularza.',
            modyfikacja: 'IGNORE pozwala ponownie uruchomić próbę, jeśli wiersz 900 już istnieje; nie tworzy duplikatu. Nie jest wymaganym dodatkiem do każdego INSERT. UPDATE i DELETE mają warunek na numer i nazwę, żeby dotykały tylko wiersza próbnego.',
            aktorzy: 'basename() zostawia nazwę pliku, a rawurlencode() koduje ją do adresu. alt jest pusty, bo imię widnieje tuż obok obrazu. FILTER_VALIDATE_INT sprawia, że do SELECT trafia liczba; gdy parametru brak, wynikiem jest null, a gdy jest błędny — false. JOIN łączy filmy z wpisami dla wybranego aktora.',
            ciasteczka: '?? podstawia zero przy pierwszej wizycie, (int) zmienia tekst na liczbę, a ++ dodaje 1. time() + 3600 oznacza godzinę od teraz. Do setcookie() podajemy tekst: (string) zamienia na niego liczbę.',
            sesje: 'session_start() musi być przed wypisywaniem HTML. W linku ?zeruj=1 liczy się obecność parametru zeruj. unset() usuwa zapis licznika, a kolejne linie zaczynają liczenie od 1.'
        };
        view.innerHTML = '<section class="lesson-path book-hero" aria-label="Wybrany rozdział">' +
            '<p class="eyebrow">ĆWICZENIA DO GITBOOKA · LEKCJA ' + escape(chapter.number) + '</p>' + heading(chapter.title) +
            '<p>' + escape(chapter.goal) + '</p><div class="actions">' +
            bookExternal(chapter.url,'Otwórz tę lekcję w GitBooku') + bookDownload + '</div></section>' +
            '<section class="panel reading book-work"><h3>Co robi kod?</h3><p>' + escape(chapter.why) + '</p>' +
            '<div class="first-try"><h3>Pierwsza próba</h3>' +
            '<ol><li><strong>Uruchom:</strong> <code>' + escape(chapter.files[0]) + '</code> przez Apache w folderze ' +
            '<code>htdocs/gitbook-php</code>.' +
            (chapter.sql ? ' Najpierw uruchom również MySQL i zaimportuj <code>' + escape(chapter.sql) + '</code> w phpMyAdmin.' : '') +
            '</li><li><strong>Zmień jedną rzecz:</strong> ' + escape(chapter.task) + '</li></ol>' +
            '<p class="first-result"><strong>Spodziewany wynik:</strong> ' + escape(chapter.result) + '</p></div>' +
            '<div id="editor-mount"></div>' +
            (extraDetail[slug] ? '<details class="full-exercise" open><summary>Rozłóż trudniejsze linie na części</summary><p>' +
                escape(extraDetail[slug]) + '</p></details>' : '') +
            (chapter.sql ? '<details class="full-exercise"><summary>Pokaż plik SQL do importu</summary><pre><code class="language-sql">' +
                escape(globalThis.PhpBookFiles[chapter.sql]) + '</code></pre></details>' : '') +
            (optional.length ? '<details class="full-exercise"><summary>Po pierwszej próbie: dalsze ćwiczenia i warianty</summary><ul>' +
                optional.map(([id,label]) => '<li>' + (typeof id === 'string' && id.startsWith('https:') ?
                    bookExternal(id,label) : '<a href="' + escape(typeof id === 'number' ? to(id, [17,18].includes(id) ? 'teoria' : 'laboratorium') : id) +
                    '">' + escape(label) + '</a>') + '</li>').join('') + '</ul></details>' : '') +
            '</section><nav class="previous-next" aria-label="Rozdziały podręcznika"><div><a class="action" href="' +
            (previous ? bookRoute(previous) : '#podrecznik') + '">' +
            (previous ? '← ' + escape(previous.title) : '← Spis tematów') + '</a></div><a class="action primary" href="' +
            (next ? bookRoute(next) : '#warianty') + '">' + (next ? escape(next.title) : 'Powtórka: warianty INF.03') + ' →</a></nav>';
        mountEditor(files, chapter.slug, bookState, () => {
            try { localStorage.setItem(bookStore, JSON.stringify(bookState.drafts)); return true; }
            catch { return false; }
        });
    }

    function firstTryMarkup(lesson) {
        const guide = globalThis.PhpFirstSteps?.[lesson.id];
        if (!guide) return '';
        const [start, change, result, help] = guide;
        return '<section class="first-try" aria-labelledby="first-try-title">' +
            '<p class="eyebrow">NA DOBRY POCZĄTEK</p><h3 id="first-try-title">Pierwsza próba</h3>' +
            '<ol><li><strong>Uruchom.</strong> ' + escape(start) + '</li>' +
            '<li><strong>Zmień jedną rzecz.</strong> ' + escape(change) + '</li></ol>' +
            '<p class="first-result"><strong>Sprawdź wynik.</strong> ' + escape(result) + '</p>' +
            '<details><summary>Jeśli nie działa</summary><p>' + escape(help) + '</p>' +
            '<p>Po zmianie kodu pobierz plik ponownie, zastąp go w htdocs i odśwież stronę na localhost.</p></details></section>';
    }

    function showLesson({lesson, stage, level}) {
        const {id, group, title, overview} = lesson;
        const data = record(id);
        const stepStatus = [data.theory, data.lab, data.quiz, missionCount(data) >= (id === 16 ? 3 : 1)];
        const panelTitle = stages.find(step => step[0] === stage)[1];
        const index = stages.findIndex(step => step[0] === stage);
        const next = index < 3 ? '<a class="action" href="' + to(id, stages[index + 1][0]) + '">' + (stage === 'laboratorium' ? 'Quiz (dla chętnych)' : 'Dalej · ' + stages[index + 1][1]) + '</a>' : '';
        const chapter = bookFor(id);
        const previousLesson = chapter ? '<a class="action" href="' + infUI.to(infUI.fromBook(chapter.slug)) + '">← Wróć do kursu PHP</a>' : id > 1 ? '<a class="action" href="' + to(id - 1) + '">← Poprzednia lekcja</a>' :
            '<a class="action" href="#start">← Start PHP</a>';
        const followingChapter = chapter && book.chapters[book.chapters.indexOf(chapter) + 1];
        const nextLesson = chapter ? '<a class="action primary" href="' + (followingChapter ? bookRoute(followingChapter) : '#warianty') +
            '">' + (followingChapter ? escape(followingChapter.title) : 'Powtórka INF.03') + ' →</a>' : id !== 16 && id < lessons.length ? '<a class="action primary" href="' + to(id + 1) + '">Następna lekcja →</a>' :
            '<a class="action primary" href="#postepy">Zobacz postępy</a>';

        view.innerHTML = '<section class="lesson-path" aria-label="Wybrana lekcja"><p class="eyebrow">' +
            escape(group.toUpperCase()) + ' · ĆWICZENIE W CODE RESCUE' + '</p><h2>' +
            escape(title) + '</h2>' + overview +
            (lesson.extra ? '<p class="optional-badge">Lekcja dodatkowa</p>' : '') +
            '<p class="book-link"><a href="' + escape(chapter ? chapter.url : lesson.gitbook) + '" target="_blank" rel="noopener noreferrer">' +
            (chapter ? 'GitBook: ' + escape(chapter.number + '. ' + chapter.title) : 'Powiązany temat w GitBooku') + ' ↗</a></p>' +
            '<nav class="stages" aria-label="Etapy lekcji">' +
            stages.map(([key, label], i) => '<a href="' + to(id, key) + '"' +
                (key === stage ? ' aria-current="page"' : '') + '><span aria-hidden="true">' + (stepStatus[i] ? '✓' : i + 1) +
                '</span>' + label + (stepStatus[i] ? '<span class="sr-only">, ukończono</span>' : '') + '</a>').join('') +
            '</nav></section><section class="panel" aria-labelledby="view-heading">' + heading(panelTitle) +
            '<div id="stage-panel"></div></section><nav class="previous-next" aria-label="Poprzednia i następna lekcja">' +
            '<div>' + previousLesson + '</div>' + nextLesson + '</nav>';

        const panel = document.getElementById('stage-panel');
        if (stage === 'quiz') return showQuiz(lesson, data, panel, next);
        if (stage === 'misje') return showMission(lesson, data, panel, level);
        const theory = stage === 'teoria';
        const key = theory ? 'theory' : 'lab';
        const explanation = '<div class="reading">' + lesson[key]
            .replaceAll('<table>', '<div class="table-wrap"><table>')
            .replaceAll('</table>', '</table></div>') + '</div>';
        const firstTry = !theory && firstTryMarkup(lesson);
        let exercise = explanation + '<div id="editor-mount"></div>';
        if (firstTry) {
            exercise = firstTry + '<div id="editor-mount"></div>' + (id === 16 ? explanation :
                '<details class="full-exercise"><summary>Kolejny krok – pełne ćwiczenie</summary>' + explanation + '</details>');
        }
        panel.innerHTML = (theory ? (
            globalThis.PhpFirstSteps?.[id] ? '<p class="start-action"><a class="action primary" href="' +
                to(id, 'laboratorium') + '">Otwórz gotowy kod i zrób pierwszą próbę</a></p>' + explanation : explanation
        ) : exercise) +
            '<div class="completion"><label class="check-label"><input id="stage-done" type="checkbox"' +
            (data[key] ? ' checked' : '') + '>' + (theory ? 'Przeczytałam / przeczytałem teorię' : 'Wykonałam / wykonałem laboratorium w XAMPP') +
            '</label>' + next + '</div><p class="save-status" id="stage-status" role="status"></p>';
        if (!theory) mountEditor(lesson.examples, 'lab', data);
        document.getElementById('stage-done').addEventListener('change', event => {
            data[key] = event.target.checked;
            const saved = save();
            refreshStageIndicators(lesson, data);
            document.getElementById('stage-status').textContent = saved ? 'Zapisano postęp.' : inMemoryMessage;
        });
    }

    function refreshStageIndicators(lesson, data) {
        const status = [data.theory, data.lab, data.quiz, missionCount(data) >= (lesson.id === 16 ? 3 : 1)];
        for (const [index, link] of [...view.querySelectorAll('.stages a')].entries()) {
            link.firstElementChild.textContent = status[index] ? '✓' : String(index + 1);
            const previous = link.querySelector('.sr-only');
            if (previous) previous.remove();
            if (status[index]) link.insertAdjacentHTML('beforeend', '<span class="sr-only">, ukończono</span>');
        }
    }

    const inMemoryMessage = 'Przeglądarka nie zapisała zmian. Zachowaj kopię w zakładce Moje postępy.';
    const xamppNote = 'Zapisz plik w folderze projektu w <code>htdocs</code> i otwórz go przez <code>localhost</code>.';

    async function copySnippet(source, fallback, status) {
        try {
            await navigator.clipboard.writeText(source);
            status.textContent = 'Kod skopiowany.';
        } catch {
            fallback();
            status.textContent = 'Kod zaznaczony. Naciśnij Ctrl+C.';
        }
    }

    function decorateCode(root) {
        for (const code of root.querySelectorAll('pre > code.language-php, pre > code.language-sql, pre > code.language-js, pre > code.language-html')) {
            if (code.parentElement.parentElement.classList.contains('code-block')) continue;
            const source = code.textContent;
            const language = code.classList.contains('language-sql') ? 'sql' :
                code.classList.contains('language-js') ? 'js' : code.classList.contains('language-html') ? 'html' : 'php';
            const pre = code.parentElement;
            const frame = document.createElement('div');
            frame.className = 'code-block';
            frame.innerHTML = '<div class="code-tools"><span>' + ({php:'PHP',sql:'SQL',js:'HTML + JavaScript',html:'HTML'})[language] +
                '</span><button type="button" class="code-copy">Kopiuj kod</button><span class="sr-only" role="status"></span></div>';
            pre.replaceWith(frame);
            frame.append(pre);
            pre.tabIndex = 0;
            pre.setAttribute('aria-label','Przykład kodu ' + language);
            globalThis.PhpCodeView.render(code,source,language);
            frame.querySelector('button').addEventListener('click', () => copySnippet(source, () => {
                const range = document.createRange();
                range.selectNodeContents(code);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
            }, frame.querySelector('[role=status]')));
        }
    }

    function mountEditor(files, area, data, saveDraft = save) {
        const mount = document.getElementById('editor-mount');
        mount.innerHTML = '<section class="editor-wrap" aria-labelledby="editor-title">' +
            '<header class="editor-head"><div><p class="eyebrow">Pracownia PHP</p>' +
            '<h3 id="editor-title">Edytor ćwiczenia</h3></div>' +
            '<button type="button" class="editor-resize" id="resize-editor" aria-pressed="false">Powiększ edytor</button></header>' +
            '<div class="editor-filebar">' +
            (files.length > 1 ? '<label for="editor-file">Plik <select id="editor-file">' +
                files.map((file, i) => '<option value="' + i + '">' + escape(file.name) + '</option>').join('') +
                '</select></label>' : '<strong>' + escape(files[0].name) + '</strong>') +
            '<span class="editor-lang" id="editor-lang"></span></div>' +
            '<div class="editor-frame" id="editor-frame">' +
            '<div class="editor-gutter" aria-hidden="true"><div id="editor-lines"></div></div>' +
            '<div class="editor-stack"><div class="editor-backdrop" aria-hidden="true"><pre class="editor-paint" id="editor-paint"></pre></div>' +
            '<textarea class="editor" id="code" aria-label="Kod wybranego pliku" aria-describedby="editor-hint" maxlength="250000" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></div></div>' +
            '<div class="editor-footer"><div class="actions"><button type="button" class="primary" id="save-file">Pobierz plik</button>' +
            '<button type="button" id="copy-code">Kopiuj kod</button></div>' +
            '<p class="save-status" id="editor-status" role="status"></p></div>' +
            '<p class="muted editor-hint" id="editor-hint">Kod jest kolorowany w trakcie pisania. Kurs go nie uruchamia. ' + xamppNote + '</p></section>';
        const picker = document.getElementById('editor-file');
        const editor = document.getElementById('code');
        const frame = document.getElementById('editor-frame');
        const status = document.getElementById('editor-status');
        const pretty = document.getElementById('editor-paint');
        const lines = document.getElementById('editor-lines');
        const languageLabel = document.getElementById('editor-lang');
        const resize = document.getElementById('resize-editor');
        const downloadButton = document.getElementById('save-file');
        const current = () => files[Number(picker?.value ?? 0)];
        const key = () => area + ':' + current().name;
        const language = () => /(?:\.sql|kwerendy\.txt)$/i.test(current().name) ? 'sql' :
            /\.css$/i.test(current().name) ? 'css' : /\.html?$/i.test(current().name) ? 'html' :
            /\.js$/i.test(current().name) ? 'js' : 'php';
        const scroll = () => {
            pretty.style.transform = 'translate(' + (-editor.scrollLeft) + 'px, ' + (-editor.scrollTop) + 'px)';
            lines.style.transform = 'translateY(' + (-editor.scrollTop) + 'px)';
        };
        let paintedCount = 0;
        let raf = 0;
        const paint = () => {
            raf = 0;
            const source = editor.value;
            // Keep the native textarea readable and responsive for very large pasted files.
            const count = source.split('\n').length;
            const active = source.length <= 24000 && count <= 2000;
            frame.classList.toggle('has-highlight', active);
            if (active) {
                pretty.innerHTML = globalThis.PhpCodeView.editorMarkup(source,language());
                if (paintedCount !== count) lines.textContent = Array.from({length:count}, (_, index) => index + 1).join('\n');
                paintedCount = count;
            } else {
                pretty.replaceChildren();
                lines.replaceChildren();
                paintedCount = 0;
            }
            languageLabel.textContent = language().toUpperCase() + ' · ' + count + (count === 1 ? ' wiersz' : ' wierszy') +
                (active ? '' : ' · duży plik');
            scroll();
        };
        const sync = () => {
            editor.value = data.drafts[key()] ?? current().content;
            editor.setSelectionRange(0,0);
            editor.scrollTop = editor.scrollLeft = 0;
            downloadButton.textContent = 'Pobierz ' + current().name;
            status.textContent = canSave ? '' : inMemoryMessage;
            paint();
        };
        picker?.addEventListener('change', sync);
        editor.addEventListener('scroll',scroll,{passive:true});
        editor.addEventListener('input', () => {
            data.drafts[key()] = editor.value;
            const message = saveDraft() ? 'Zapisano szkic w przeglądarce.' : 'Nie udało się zapisać szkicu. Pobierz plik przed zamknięciem strony.';
            if (status.textContent !== message) status.textContent = message;
            if (!raf) raf = requestAnimationFrame(paint);
        });
        resize.addEventListener('click', () => {
            const expanded = mount.querySelector('.editor-wrap').classList.toggle('editor-expanded');
            resize.setAttribute('aria-pressed',String(expanded));
            resize.textContent = expanded ? 'Zmniejsz edytor' : 'Powiększ edytor';
            scroll();
        });
        downloadButton.addEventListener('click', () => download(current().name, editor.value));
        document.getElementById('copy-code').addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(editor.value);
                status.textContent = 'Kod skopiowany.';
            } catch {
                editor.focus();
                editor.select();
                status.textContent = 'Kod zaznaczony. Skopiuj go skrótem Ctrl+C.';
            }
        });
        sync();
    }

    function showQuiz(lesson, data, panel, next) {
        panel.innerHTML = '<p class="muted">Odpowiedz na oba pytania. Po sprawdzeniu możesz poprawić odpowiedzi.</p>' +
            (data.quiz ? '<p>Quiz zaliczony wcześniej.</p>' : '') +
            '<form class="quiz">' + lesson.quiz.map((item, index) =>
                '<fieldset><legend>' + (index + 1) + '. ' + item.prompt + '</legend>' +
                item.options.map((option, value) => '<label class="option"><input required type="radio" name="q' + index +
                    '" value="' + value + '"><span>' + option + '</span></label>').join('') +
                '<p class="feedback" id="quiz-feedback-' + index + '"></p></fieldset>').join('') +
            '<div class="actions"><button type="submit" class="primary">Sprawdź odpowiedzi</button>' +
            next + '</div><p class="feedback" id="quiz-score" role="status"></p></form>';

        panel.querySelector('form').addEventListener('submit', event => {
            event.preventDefault();
            const answers = new FormData(event.currentTarget);
            let score = 0;
            for (const [index, item] of lesson.quiz.entries()) {
                const correct = Number(answers.get('q' + index)) === item.answer;
                if (correct) score++;
                const feedback = document.getElementById('quiz-feedback-' + index);
                feedback.dataset.kind = correct ? 'ok' : 'error';
                feedback.textContent = correct ? 'Poprawna odpowiedź.' : 'Sprawdź ten fragment w teorii i spróbuj ponownie.';
            }
            const passed = score === lesson.quiz.length;
            const result = document.getElementById('quiz-score');
            result.dataset.kind = passed ? 'ok' : 'error';
            result.textContent = 'Wynik ' + score + '/' + lesson.quiz.length + (passed ? ' · quiz zaliczony.' : ' · spróbuj ponownie.');
            if (passed) {
                data.quiz = true;
                if (!save()) result.textContent += ' ' + inMemoryMessage;
                refreshStageIndicators(lesson, data);
            }
        });
    }

    function showMission(lesson, data, panel, level) {
        const mission = lesson.missions[level];
        panel.innerHTML = '<p class="muted">' + (lesson.id === 16 ?
            'Wykonaj trzy etapy arkusza „Szkolna wypożyczalnia”. Pełne polecenie znajdziesz w Laboratorium.' :
            'Wybierz poziom i porównaj działanie swojego skryptu z wynikiem opisanym w poleceniu.') + '</p>' +
            '<nav class="stages levels" aria-label="Poziom misji">' +
            lesson.missions.map((entry, index) => '<a href="' + to(lesson.id, 'misje/' + (index + 1)) +
                '"' + (index === level ? ' aria-current="page"' : '') + '>' + escape(entry.label) +
                (data.levels[index] ? '<span aria-label="Sprawdzono">✓</span>' : '') + '</a>').join('') +
            '</nav><p class="mission-brief">' + mission.brief + '</p><div id="editor-mount"></div>' +
            '<div class="completion"><label class="check-label"><input id="mission-done" type="checkbox"' +
            (data.levels[level] ? ' checked' : '') + '>Sprawdziłam / sprawdziłem wynik w XAMPP</label></div>' +
            '<p class="save-status" id="mission-status" role="status"></p>';
        mountEditor(mission.files, String(level), data);
        document.getElementById('mission-done').addEventListener('change', event => {
            data.levels[level] = event.target.checked;
            const saved = save();
            refreshStageIndicators(lesson, data);
            const current = panel.querySelector('.levels [aria-current]');
            const icon = current.querySelector('span');
            if (icon) icon.remove();
            if (event.target.checked) current.insertAdjacentHTML('beforeend', '<span aria-label="Sprawdzono">✓</span>');
            document.getElementById('mission-status').textContent = saved ? 'Zapisano samoocenę.' : inMemoryMessage;
        });
    }

    function showProgress() {
        const markup=infUI.progressList();
        view.innerHTML = '<section class="panel" aria-labelledby="view-heading">' + heading('Mapa kompetencji PHP') +
            '<p>Postęp obejmuje cztery etapy. Quiz sprawdza odpowiedź, a wynik PHP i misję weryfikujesz samodzielnie w XAMPP.</p>' +
            '<p class="muted">Postępy nie są przesyłane nauczycielowi. Plik zawiera również szkice z ćwiczeń.</p>' +
            '<div class="actions"><button class="primary" type="button" id="export">Eksportuj postępy PHP</button>' +
            '<button type="button" id="import-button">Importuj postępy PHP</button>' +
            '<input type="file" id="import" accept=".json,application/json" hidden></div><p class="feedback" id="transfer-status" role="status"></p>' +
            markup + '</section>';
        const input = document.getElementById('import');
        document.getElementById('export').addEventListener('click', () =>
            download('CODE_RESCUE_Postepy_PHP.json', JSON.stringify({format, lessons:records, curriculum:infUI.exportData()}, null, 2), 'application/json'));
        document.getElementById('import-button').addEventListener('click', () => input.click());
        input.addEventListener('change', async () => {
            const file = input.files[0];
            if (!file) return;
            try {
                if (file.size > 32_000_000) throw new Error('Plik jest za duży.');
                const payload=JSON.parse(await file.text());
                const incoming = decode(payload);
                infUI.merge(payload.curriculum);
                for (const [key, data] of Object.entries(incoming)) {
                    const current = record(key);
                    current.theory ||= data.theory;
                    current.lab ||= data.lab;
                    current.quiz ||= data.quiz;
                    current.levels = levelNames.map((_, i) => Boolean(current.levels[i] || data.levels[i]));
                    current.drafts = {...data.drafts, ...current.drafts};
                }
                const oldSaved = save();
                const saved = infUI.persist() && oldSaved;
                if (route().page !== 'postepy') return;
                showProgress();
                document.getElementById('import-button').focus();
                document.getElementById('transfer-status').textContent = saved ?
                    'Połączono zaimportowane postępy z bieżącymi. Zachowano bieżące szkice.' : inMemoryMessage;
            } catch (error) {
                const status = document.getElementById('transfer-status');
                if (!status) return;
                status.dataset.kind = 'error';
                status.textContent = error instanceof SyntaxError ? 'Nie udało się odczytać pliku JSON.' : error.message;
            } finally {
                input.value = '';
            }
        });
    }

    function renderTable({caption, headings, rows}) {
        return '<div class="table-wrap practice-table"><table><caption>' + escape(caption) +
            '</caption><thead><tr>' + headings.map(label => '<th scope="col">' + escape(label) + '</th>').join('') +
            '</tr></thead><tbody>' + rows.map(row => '<tr>' +
                row.map(cell => '<td>' + escape(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    }

    function showExamVariants(id) {
        const variants = globalThis.PhpExamVariants || [];
        const selected = variants.find(item => item.id === id);
        const pack = '<a class="action primary" href="Warianty_PHP_INF03.zip" download>Pobierz pliki i bazę (ZIP)</a>';
        const fixtureNote = '<p class="inf-exam-tip"><strong>Kolejność ma znaczenie.</strong> Na świeżej bazie zrób najpierw ' +
            '<a href="#warianty/terminy">daty</a> i <a href="#warianty/plik">plik TXT</a>. Dopiero potem wykonaj zapis rezerwacji i korektę. ' +
            'Po zmianach liczba wyników może być inna i nie musi oznaczać błędu w kodzie.</p>';
        const linkOut = ([label, url]) => '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + ' ↗</a>';
        if (!selected) {
            view.innerHTML = '<section class="panel">' + heading('Warianty egzaminacyjne PHP') +
                '<p>Zacznij od jednego wzorca, nie od całego arkusza. Każdy wariant pokazuje: co rozpoznać w poleceniu, od czego zacząć, jak wygląda kod i po czym poznać, że działa.</p>' +
                '<p class="note">Poniżej są autorskie ćwiczenia oparte na powtarzających się poleceniach z arkuszy. Nie są listą wszystkich możliwych zadań CKE. Przykłady uruchamiaj lokalnie w XAMPP, nie w edytorze na stronie.</p>' +
                '<div class="actions">' + pack + '</div>' +
                '<h3>Jeśli dopiero zaczynasz</h3><div class="practice-grid">' +
                '<a class="practice-card" href="#podrecznik/polaczenie"><strong>Połączenie z bazą</strong><span>Najpierw import SQL i mysqli_connect.</span></a>' +
                '<a class="practice-card" href="#podrecznik/tabela"><strong>SELECT w tabeli i na liście</strong><span>Pierwsza pętla po rekordach.</span></a>' +
                '<a class="practice-card" href="#podrecznik/formularze"><strong>Odbiór i sprawdzanie danych</strong><span>GET, filter_input(), null i false.</span></a>' +
                '<a class="practice-card" href="#podrecznik/ciasteczka"><strong>Ciasteczko</strong><span>Zapamiętaj ustawienie po odświeżeniu.</span></a></div>' +
                '<h3>Wzorce z arkuszy do przećwiczenia</h3>' + fixtureNote + '<div class="practice-grid">' +
                variants.map(item => '<a class="practice-card" href="#warianty/' + escape(item.id) + '"><strong>' + escape(item.title) +
                    '</strong><span>' + escape(item.lead) + '</span></a>').join('') + '</div>' +
                '<h3>Gdy arkusz łączy kilka technologii</h3><p>PHP pobiera i zapisuje dane po stronie serwera. JavaScript może przełączać sekcje albo zmieniać wygląd już wyświetlonej strony. Zacznij od tego, żeby każda część działała oddzielnie. ' +
                linkOut(['Arkusz INF.03-08-25.06-SG: podział PHP i JavaScript','https://www.ee-informatyk.pl/arkusze-praktyczne/INF.03-08-25.06-SG.pdf#page=4']) +
                ' · <a href="../index.html">Przejdź do kursu JavaScript</a>.</p>' +
                '<p>Na koniec połącz umiejętności: <a href="#lekcja-16/laboratorium">pełny arkusz treningowy „Szkolna wypożyczalnia”</a>. Oficjalny zakres: ' +
                linkOut(['Informator CKE','https://bip.cke.gov.pl/attachments/download/8553#page=41']) + '.</p></section>';
            return;
        }
        const fromBook = {katalog:'aktorzy', formularz:'formularze', szukaj:'formularze',
            koszyk:'formularze', korekta:'modyfikacja', panel:'sesje', terminy:'formularze',
            agregaty:'select', plik:'select', losowanie:'select'};
        const parentChapter = book.chapters.find(chapter => chapter.slug === fromBook[selected.id]);
        const references = [selected.exam, selected.more, selected.gitbook && ['Powiązany rozdział w GitBooku',selected.gitbook]].filter(Boolean);
        view.innerHTML = '<section class="panel"><p class="eyebrow">PHP · WARIANT EGZAMINACYJNY</p>' + heading(selected.title) +
            '<p>' + escape(selected.lead) + '</p><div class="actions">' + pack + '<a class="action" href="#warianty">Wszystkie warianty</a></div>' +
            (parentChapter ? '<p class="book-link"><a href="' + bookRoute(parentChapter) + '">Powtórz najpierw temat z podręcznika: ' +
                escape(parentChapter.title) + '</a></p>' : '') +
            (['terminy','plik','formularz','korekta'].includes(selected.id) ? fixtureNote : '') +
            '<section class="first-try"><h3>Pierwsza próba</h3><p>Z paczki wybierz folder <code>' +
            escape(selected.files[0].name.split('/')[0]) + '</code>. Instrukcja START.txt pokazuje, jak uruchomić go z bazą w XAMPP.</p><p>' + escape(selected.try) +
            '</p><p class="first-result"><strong>Sprawdź wynik.</strong> ' + escape(selected.result) + '</p></section>' +
            '<div class="reading"><h3>Co się dzieje krok po kroku?</h3><ol>' + selected.steps.map(([name, text]) =>
                '<li><strong>' + escape(name) + '.</strong> ' + escape(text) + '</li>').join('') + '</ol>' +
            '<h3>Kod do porównania</h3>' + selected.files.map((file, i) => '<details class="practice-solution"' + (i === 0 ? ' open' : '') +
                '><summary>' + escape(file.name) + '</summary><pre><code class="language-' + (file.name.endsWith('.html') ? 'html' : 'php') +
                '">' + escape(file.text) + '</code></pre></details>').join('') +
            (references.length ? '<h3>Gdzie spotkasz podobne polecenie?</h3><ul>' + references.map(x => '<li>' + linkOut(x) + '</li>').join('') + '</ul>' : '') +
            '</div></section>';
    }

    function showPractice(exampleId) {
        const selected = practice.find(example => example.id === exampleId);
        const cardsFor = examples => '<div class="practice-grid">' + examples.map(example =>
            '<a class="practice-card" href="#przyklady/' + example.id + '"><strong>' + escape(example.title) +
            '</strong><span>' + escape(example.concepts) + '</span></a>').join('') + '</div>';
        const archive = '<a class="action" href="Przyklady_PHP_INF03.zip" download>Pobierz pliki przykładów (ZIP)</a>';
        if (!selected) {
            view.innerHTML = '<section class="panel" aria-labelledby="view-heading">' + heading('Przykłady INF.03') +
                '<p>Cztery autorskie zadania w stylu części praktycznej. Zacznij od polecenia, a po próbie porównaj swoją pracę z oczekiwanym wynikiem i rozwiązaniem.</p>' +
                '<p class="muted">Cztery przykłady egzaminacyjne korzystają z bazy <code>pracownia_php</code>. W każdym pliku pokazano pełne połączenie z bazą. Paczkę rozpakuj w <code>htdocs</code> i uruchamiaj przez <code>localhost</code>.</p>' +
                cardsFor(practice.filter(example=>!example.bonus)) + '<h3>Krótkie przykłady dodatkowe: tekst w HTML, sesje i ciasteczka</h3>' +
                cardsFor(practice.filter(example=>example.bonus)) + '<div class="actions">' + archive +
                '<a class="action" href="' + to(16, 'laboratorium') + '">Pełny arkusz „Szkolna wypożyczalnia”</a></div></section>';
            return;
        }

        const tests = selected.tests ? renderTable({
            caption:'Próby do samodzielnego sprawdzenia',
            headings:['Dane lub czynność', 'Oczekiwany wynik'],
            rows:selected.tests
        }) : '';
        const steps = '<ol>' + selected.steps.map(([title, detail]) =>
            '<li><strong>' + escape(title) + '.</strong> ' + escape(detail) + '</li>').join('') + '</ol>';
        view.innerHTML = '<section class="panel" aria-labelledby="view-heading">' +
            '<p class="eyebrow">' + escape(selected.concepts) + '</p>' + heading(selected.title) +
            '<div class="reading"><h3>Polecenie</h3>' +
            (selected.setup ? '<p class="note">' + escape(selected.setup) + '</p>' : '') +
            (selected.startExample ? '<p><a href="#przyklady/' + escape(selected.startExample) + '">Otwórz prostszy przykład</a></p>' : '') +
            (selected.startWithCode ? '<p><button class="primary" type="button" id="download-first-example">Pobierz gotowy ' +
                escape(selected.filename) + '</button></p>' : '') +
            '<ol>' + selected.task.map(task => '<li>' + escape(task) + '</li>').join('') + '</ol>' +
            (selected.preview ? renderTable(selected.preview) : '') + tests +
            '<details class="practice-solution"><summary>' + (selected.startWithCode ? 'Zobacz kod i wyjaśnienie' : 'Rozwiązanie krok po kroku') + '</summary>' + steps +
            '<h3><code>' + escape(selected.filename) + '</code></h3><pre><code class="language-php">' + escape(selected.code) + '</code></pre>' +
            '<button type="button" id="download-example">Pobierz ' + escape(selected.filename) + '</button></details></div>' +
            '<div class="actions"><a class="action" href="#przyklady">← Wszystkie przykłady</a>' +
            '<a class="action" href="' + to(selected.lesson) + '">Powtórz teorię z lekcji ' + selected.lesson + '</a>' +
            (selected.source ? '<a class="action" href="' + escape(selected.source) + '" target="_blank" rel="noopener noreferrer">Rozdział GitBook ↗</a>' : '') +
            (selected.bonus ? '' : archive) + '</div></section>';
        for (const id of ['download-example','download-first-example']) {
            document.getElementById(id)?.addEventListener('click', () => download(selected.filename, selected.code));
        }
    }

    function showMaterials() {
        view.innerHTML = '<section class="panel" aria-labelledby="view-heading">' + heading('Materiały do pobrania') +
            '<div class="reading"><p>Rozpakuj pliki ucznia i skopiuj wybrany projekt do folderu <code>htdocs</code>. Przykłady z bazy uruchamiaj przez <code>localhost</code>. Przykład z wyświetlaniem tekstu, sesje i ciasteczka z paczki przykładów wymagają tylko Apache.</p>' +
            '<ul><li><strong>Ćwiczenia</strong> · pierwsze skrypty PHP, plik do debugowania i baza <code>pracownia_php.sql</code>.</li>' +
            '<li><strong>Arkusz „Szkolna wypożyczalnia”</strong> · makieta, CSS, plik kwerend i baza <code>wypozyczalnia.sql</code>.</li></ul></div>' +
            '<div class="actions">' + bookDownload + '<a class="action primary" href="Pliki_ucznia_PHP_INF03.zip" download>Pobierz pliki ucznia (ZIP)</a>' +
            '<a class="action" href="Przyklady_PHP_INF03.zip" download>Pobierz przykłady INF.03 (ZIP)</a>' +
            '<a class="action" href="' + to(16, 'laboratorium') + '">Otwórz arkusz</a></div></section>';
    }

    const syncMobileNavigation = () => { mobileNavigation.open = !mobile.matches; };
    syncMobileNavigation();
    mobile.addEventListener('change', syncMobileNavigation);
    navigation.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link) return;
        if (mobile.matches) mobileNavigation.open = false;
        if (link.hash === location.hash) setFocus(true);
    });
    document.querySelector('.skip').addEventListener('click', event => {
        event.preventDefault();
        setFocus(true);
    });
    window.addEventListener('hashchange', () => render(true));
    render();
})();
