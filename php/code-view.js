/* Display-only highlighting. This module never executes or modifies code. */
(() => {
    'use strict';
    const key = new Set(('echo print if elseif else endif for endfor while endwhile foreach endforeach as function return ' +
        'require require_once include include_once true false null exit die isset empty switch case default break continue').split(' '));
    const sql = new Set(('select distinct from where join left inner on as group by having order asc desc limit ' +
        'insert into values update set delete and or not null count sum create alter table').split(' '));
    const token = /<\?(?:php|=)?|\?>|<!--|-->|\/\*|\*\/|\/\/|--(?=\s)|#|"(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?|\$[A-Za-z_][\w]*|[A-Za-z_][\w]*|\d+(?:\.\d+)?|<\/?[!\w:-]+|[^\s]|\s+/gi;
    const escape = s => s.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
    const span = (text,kind) => kind ? '<span class="code-'+kind+'">'+escape(text)+'</span>' : escape(text);

    function markup(source, language = 'php') {
        let mode = language === 'sql' ? 'sql' : 'html';
        let block = '';
        return source.replace(/\r\n?/g, '\n').replace(/\n$/,'').split('\n').map(line=>{
            token.lastIndex = 0;
            let out='', match;
            while ((match=token.exec(line))) {
                const text=match[0], lower=text.toLowerCase(), end=token.lastIndex;
                let kind='';
                if (block) {
                    kind='comment';
                    if (text===block) block='';
                } else if (text === '<!--' && mode==='html' || text === '/*' && mode!=='html') {
                    block=text==='<!--'?'-->':'*/';
                    kind='comment';
                } else if ((text === '//' || text==='#') && mode==='php' || text==='--' && mode==='sql') {
                    out += span(line.slice(match.index),'comment');
                    break;
                } else if (lower === '<?php' || text === '<?=') {
                    mode = 'php'; kind='mark';
                } else if (text === '?>' && mode==='php') {
                    mode = 'html'; kind='mark';
                } else if (text[0]==='"' || text[0]==="'") {
                    kind='string';
                    // PHP tags may occur inside HTML attributes. Keep the emitted value readable;
                    // a quoted HTML attribute is displayed as a single string.
                } else if (mode==='php' && text.startsWith('$')) kind='var';
                else if (mode==='php' && key.has(lower) || mode==='sql' && sql.has(lower)) kind='keyword';
                else if (mode==='php' && /^[A-Za-z_]\w*$/.test(text) && /^\s*\(/.test(line.slice(end))) kind='fn';
                else if (/^\d+(?:\.\d+)?$/.test(text)) kind='num';
                else if (mode==='html' && /^<\/?[!\w]/.test(text)) kind='mark';
                out += span(text,kind);
            }
            return '<span class="code-line">'+(out||' ')+'</span>';
        }).join('\n');
    }
    function render(code, source, language) {
        code.innerHTML = source.length > 24000 ? escape(source) : markup(source,language);
        code.classList.toggle('code-lines',source.length <= 24000);
    }
    globalThis.PhpCodeView = {markup,render};
})();
