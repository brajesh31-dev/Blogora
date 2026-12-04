import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HtmlValidate } from 'html-validate';
import { JSDOM } from 'jsdom';
import postcss from 'postcss';
import { parseDocument } from 'yaml';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const html = new HtmlValidate({
    rules: {
        'close-order': 'error',
        'element-required-attributes': 'error',
        'no-dup-attr': 'error',
        'no-unknown-elements': 'error',
        'valid-id': 'error',
        'void-content': 'error',
    },
});
for (const path of ['index.html', '404.html']) {
    const result = await html.validateFile(path);
    assert(result.valid, JSON.stringify(result.results, null, 2));
}
postcss.parse(await readFile('style.css', 'utf8'), { from: 'style.css' });

const { window } = new JSDOM('');
globalThis.window = window;
globalThis.document = window.document;
try {
    const { default: mermaid } = await import('mermaid');
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
    const files = [
        ...await readdir('.', { withFileTypes: true }),
        ...await readdir('docs', { recursive: true, withFileTypes: true }),
        ...await readdir('.github', { recursive: true, withFileTypes: true }),
    ];
    const markdown = files
        .filter(file => file.isFile() && file.name.endsWith('.md'))
        .map(file => resolve(file.parentPath, file.name));
    const normalize = value => value.trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-');
    const docs = new Map(await Promise.all(markdown.map(async path => {
        const source = await readFile(path, 'utf8');
        assert(!source.includes('\uFFFD'), `Invalid character in ${path}`);
        const fences = [...source.matchAll(/^`{3}([^\r\n]*)/gm)];
        assert(fences.length % 2 === 0, `Unclosed Markdown fence in ${path}`);
        const code = /^`{3}[^\r\n]*\r?\n[\s\S]*?^`{3}[ \t]*\r?$/gm;
        const prose = source.replace(code, '');
        const anchors = new Set();
        const headings = [...prose.matchAll(/^#{1,6} +(.+)$/gm)];
        for (const heading of headings) {
            const slug = normalize(heading[1]);
            let anchor = slug;
            for (let suffix = 1; anchors.has(anchor); suffix++) anchor = `${slug}-${suffix}`;
            anchors.add(anchor);
        }
        return [path, { source, prose, anchors }];
    })));
    let diagrams = 0;
    for (const [path, doc] of docs) {
        for (const [, diagram] of doc.source.matchAll(/^`{3}mermaid\r?\n([\s\S]*?)^`{3}\s*$/gm)) {
            assert(await mermaid.parse(diagram), `Invalid Mermaid in ${path}`);
            diagrams++;
        }
        for (const [, target, fragment] of doc.prose.matchAll(/\]\(([^\s)#]*)#([^\s)]+)\)/g)) {
            if (/^[a-z]+:/i.test(target)) continue;
            const destination = target ? resolve(dirname(path), decodeURIComponent(target)) : path;
            const linked = docs.get(destination);
            if (linked) assert(linked.anchors.has(decodeURIComponent(fragment)), `Broken anchor ${path} → ${target}#${fragment}`);
        }
    }
    const workflows = await readdir('.github/workflows');
    for (const path of [...workflows.map(file => `.github/workflows/${file}`), '.github/dependabot.yml', 'CITATION.cff']) {
        const parsed = parseDocument(await readFile(path, 'utf8'));
        assert.equal(parsed.errors.length, 0, `${path}: ${parsed.errors.join('\n')}`);
    }
    console.log(`Checked HTML, CSS syntax, ${docs.size} Markdown files, ${diagrams} Mermaid diagrams and ${workflows.length} workflow YAML files.`);
} finally {
    window.close();
}
