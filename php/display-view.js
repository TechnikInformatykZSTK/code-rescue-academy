'use strict';

globalThis.PhpDisplayView = ({view, escape:e}) => {
    const cases = globalThis.PhpDisplayPatterns;
    const url = id => '#wyswietlanie' + (id ? '/' + id : '');
    const headings = label => '<h2 id="view-heading" tabindex="-1">' + e(label) + '</h2>';
    const archive = '<a class="action" href="Cwiczenia_PHP_GitBook_INF03.zip" download>Pobierz pliki i bazy ZIP</a>';
    const startup = {
        wyswietlanie:['list','table','both'],
        lista:['list'],
        tabela:['table'],
        echo:['echo'],
        formularze:['choose','filter'],
        select:['list','table'],
        aktorzy:['actor']
    };
    const link = item => '<a href="' + url(item.id) + '">' + e(item.title) + '</a>';

    function related(slug) {
        const ids = startup[slug];
        return ids ? '<aside class="display-related"><strong>Zobacz działający przykład w XAMPP</strong>' +
            '<p>Najpierw porównaj efekt na stronie z poleceniem, potem otwórz kod.</p><ul>' +
            ids.map(id => '<li>' + link(cases.find(x => x.id === id)) + '</li>').join('') +
            '</ul></aside>' : '';
    }

    function preview(item) {
        const {list,rows,choices,actors,lines,caption} = item.preview;
        return '<figure class="display-preview"><figcaption>Jak wygląda wynik' +
            (caption ? ' · ' + e(caption) : '') + '</figcaption><div class="display-sample">' +
            (list ? '<ul>' + list.map(text => '<li>' + e(text) + '</li>').join('') + '</ul>' : '') +
            (rows ? '<table aria-label="Przykładowy cennik"><thead><tr><th scope="col">Produkt</th>' +
                '<th scope="col">Cena</th></tr></thead><tbody>' + rows.map(row =>
                    '<tr>' + row.map(value => '<td>' + e(value) + '</td>').join('') + '</tr>').join('') + '</tbody></table>' : '') +
            (choices ? '<p class="display-field">Produkt <select disabled aria-label="Produkt, podgląd listy">' +
                choices.map(value => '<option' + (value === 'Mysz' ? ' selected' : '') + '>' + e(value) + '</option>').join('') +
                '</select></p><p class="muted">Opcje na liście: ' + e(choices.join(', ')) + '.</p>' : '') +
            (actors ? '<ul class="display-actors">' + actors.map(([name, src, film]) =>
                '<li><img width="40" height="40" alt="" src="' + e(src) + '"><span><strong>' +
                e(name) + '</strong><br>Film w szczegółach: ' + e(film) + '</span></li>').join('') + '</ul>' : '') +
            (lines ? lines.map(line => '<p>' + e(line) + '</p>').join('') : '') +
            '</div></figure>';
    }

    function index() {
        const sections = [
            ['Zacznij tutaj', 'Najpierw jeden wiersz, potem wszystkie wiersze.', ['echo','list','table']],
            ['Kiedy to już działa', 'Przećwicz kilka bloków i wybór danych na stronie.', ['both','choose','filter','actor']]
        ];
        return '<section class="lesson-path book-hero"><p class="eyebrow">PHP I MYSQL · PRZYKŁADY DO GITBOOKA</p>' +
            headings('Wyświetlanie danych na stronie') +
            '<p>Wybierz efekt, który masz uzyskać w zadaniu. W każdym przykładzie zobaczysz wynik, pełny plik PHP i jedną zmianę do samodzielnego zrobienia.</p>' +
            '<div class="actions"><a class="action primary" href="' + url('list') +
            '">Zacznij od listy z bazy</a>' + archive + '</div></section>' +
            sections.map(([title,subtitle,ids]) => '<section class="panel display-group"><h3>' + e(title) +
                '</h3><p class="muted">' + e(subtitle) + '</p><div class="display-grid">' +
                ids.map(id => {
                    const item = cases.find(entry => entry.id === id);
                    return '<a class="display-card" href="' + url(id) + '"><strong>' + e(item.title) +
                        '</strong><span>' + e(item.prompt) + '</span></a>';
                }).join('') + '</div></section>').join('');
    }

    function example(item) {
        const start = 'http://localhost/gitbook-php/' + item.files[0].path;
        const db = item.sql ? '<li>Włącz też MySQL. W <a href="http://localhost/phpmyadmin/" target="_blank" rel="noopener noreferrer">phpMyAdmin</a> wejdź w <strong>Import</strong> i wybierz <code>' +
            e(item.sql) + '</code> z folderu <code>gitbook-php</code>. Ten plik sam tworzy bazę.</li>' : '<li>Ta próba nie wymaga uruchamiania MySQL.</li>';
        return '<section class="lesson-path book-hero"><p><a href="' + url() + '">← Wszystkie formy wyświetlania</a></p>' +
            '<p class="eyebrow">PHP I MYSQL · PRZYKŁAD DO GITBOOKA</p>' + headings(item.title) +
            '<p><strong>Polecenie:</strong> ' + e(item.prompt) + '</p>' +
            '<div class="actions"><button class="primary" type="button" data-display-run>Jak uruchomić w XAMPP?</button></div></section>' +
            '<section class="panel display-first"><div class="reading"><h3>Od danych do HTML</h3><ol class="display-trace">' +
            item.trace.map(([token,text]) => '<li><code>' + e(token) + '</code><span>' + e(text) + '</span></li>').join('') +
            '</ol></div>' + preview(item) + '</section>' +
            '<section class="panel display-code"><h3>Pełny kod</h3>' +
            (item.note ? '<p>' + e(item.note) + '</p>' : '') +
            '<p class="muted">Kod uruchomisz w XAMPP. Powyżej pokazano przykładowy wynik, bez wykonywania PHP na tej stronie.</p>' +
            item.files.map((file,i) => '<details class="practice-solution"' + (i === 0 ? ' open' : '') +
                '><summary><code>' + e(file.path) + '</code></summary><pre><code class="language-php">' +
                e(file.code) + '</code></pre></details>').join('') +
            (item.sql ? '<details class="display-escape"><summary>Po co tutaj htmlspecialchars()?</summary><p>Pokazuje nazwę jako zwykły tekst, nawet jeśli zawiera znak &lt; lub cudzysłów. Nie zmienia danych w bazie ani zapytania. W tych plikach stosujemy je przy wypisywaniu tekstu z bazy, nie przy liczbowym id.</p></details>' : '') +
            '</section><section class="panel display-run reading"><h3 id="display-run-heading" tabindex="-1">Uruchom i zmień jedną rzecz</h3>' +
            '<div class="actions">' + archive + '</div><ol><li>Rozpakuj folder <code>gitbook-php</code> do <code>C:\\xampp\\htdocs</code>. Włącz Apache w XAMPP.</li>' +
            db + '<li>Otwórz <a href="' + e(start) + '" target="_blank" rel="noopener noreferrer"><code>' + e(start) +
            '</code></a>. Potem zapisz zmiany w pliku w <code>htdocs</code> i odśwież stronę.</li></ol>' +
            '<p><strong>Twoja próba:</strong> ' + e(item.task) + '</p><details class="first-result"><summary>Sprawdź spodziewany wynik</summary><p>' + e(item.result) +
            '</p></details><div class="actions"><a href="#podrecznik/' + e(item.lesson) + '">Wróć do lekcji w kursie</a>' +
            '<a href="' + e(item.source) + '" target="_blank" rel="noopener noreferrer">Zobacz temat w GitBooku ↗</a></div></section>';
    }

    function show(id) {
        const item = cases.find(entry => entry.id === id);
        view.innerHTML = item ? example(item) : index();
        view.querySelector('[data-display-run]')?.addEventListener('click', () => {
            const target = document.getElementById('display-run-heading');
            target.focus({preventScroll:true});
            target.scrollIntoView({block:'start'});
        });
    }
    return {show, related};
};
