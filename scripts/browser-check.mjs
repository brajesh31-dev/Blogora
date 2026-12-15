import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const [chrome, url, screenshots, captureMode] = process.argv.slice(2);
assert(chrome && url, 'Usage: node scripts/browser-check.mjs CHROME URL [SCREENSHOT_DIR] [--full-main]');
assert(!captureMode || (screenshots && captureMode === '--full-main'), 'Invalid capture mode');
if (screenshots) await mkdir(screenshots, { recursive: true });
const axe = process.env.BLOGORA_AXE_SOURCE
    ? await readFile(process.env.BLOGORA_AXE_SOURCE, 'utf8')
    : null;
async function startChrome() {
    for (let attempt = 1; attempt <= 2; attempt++) {
        const profile = await mkdtemp(join(tmpdir(), 'blogora-chrome-'));
        const child = spawn(chrome, [
            '--headless', '--hide-scrollbars', '--no-first-run', '--disable-dev-shm-usage',
            '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
        ], { stdio: ['ignore', 'ignore', 'pipe'] });
        let diagnostics = '';
        let stopping = false;
        child.stderr.setEncoding('utf8');
        child.stderr.on('data', chunk => { diagnostics = (diagnostics + chunk).slice(-2000); });
        child.once('error', error => {
            diagnostics += error.message;
            stopping = true;
        });
        const closed = new Promise(resolve => child.once('close', () => {
            stopping = true;
            resolve();
        }));
        const stop = async () => {
            child.kill();
            await closed;
            await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
        };
        for (let poll = 0; poll < 200 && !stopping; poll++) {
            const file = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
            const port = file.split('\n')[0].trim();
            if (port) return { port, stop };
            await delay(100);
        }
        await stop();
        const detail = `Chrome startup attempt ${attempt} failed: ${diagnostics.trim() || 'DevTools port unavailable'}`;
        if (attempt === 2) throw new Error(detail);
        console.warn(detail);
    }
}

const { port, stop } = await startChrome();
let socket;
try {
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
        socket.addEventListener('open', resolve, { once: true });
        socket.addEventListener('error', reject, { once: true });
    });
    let id = 0;
    const pending = new Map();
    let pageLoaded;
    socket.addEventListener('message', ({ data }) => {
        const response = JSON.parse(data);
        const call = pending.get(response.id);
        if (call) {
            pending.delete(response.id);
            if (response.error) call.reject(new Error(response.error.message));
            else call.resolve(response.result);
        }
        if (response.method === 'Page.loadEventFired') pageLoaded?.();
    });
    const call = (method, params = {}) => new Promise((resolve, reject) => {
        const request = ++id;
        pending.set(request, { resolve, reject });
        socket.send(JSON.stringify({ id: request, method, params }));
    });
    await call('Page.enable');
    for (const width of [320, 375, 425, 768, 899, 900, 1024, 1440, 1920]) {
        await call('Emulation.setDeviceMetricsOverride', {
            width, height: 1000, deviceScaleFactor: 1, mobile: false,
        });
        const loaded = new Promise(resolve => { pageLoaded = resolve; });
        const destination = new URL(url);
        destination.hash = '';
        const navigation = await call('Page.navigate', { url: destination.href });
        assert(!navigation.errorText, navigation.errorText);
        await Promise.race([loaded, delay(8000, null, { ref: false }).then(() => {
            throw new Error('Page load timed out');
        })]);
        const { result, exceptionDetails } = await call('Runtime.evaluate', {
            expression: `(() => {
                const section = document.querySelector('.image-text');
                const overflow = document.documentElement.scrollWidth > innerWidth
                    ? [...document.querySelectorAll('main *')].filter(element => {
                        const bounds = element.getBoundingClientRect();
                        return Math.max(bounds.right, bounds.left + element.scrollWidth) > innerWidth;
                    }).slice(0, 8).map(element => element.className || element.tagName)
                    : [];
                return {
                    width: innerWidth,
                    scrollWidth: document.documentElement.scrollWidth,
                    overflow,
                    imagesLoaded: [...document.images].every(image => image.complete && image.naturalWidth),
                    direction: section && getComputedStyle(section).flexDirection,
                    sections: document.querySelectorAll('main > section').length,
                    applicationScripts: [...document.scripts].filter(script => script.type !== 'application/ld+json').length,
                    mainHeight: Math.ceil(document.querySelector('main').getBoundingClientRect().height),
                };
            })()`,
            returnByValue: true,
        });
        assert(!exceptionDetails, 'Unable to measure page');
        const page = result.value;
        assert.equal(page.width, width, 'Chrome viewport width');
        assert.equal(page.imagesLoaded, true, 'Every image loaded');
        assert.equal(page.sections, 3, 'Original page sections');
        assert.equal(page.applicationScripts, 0, 'The published page has no application JavaScript');
        assert.equal(page.direction, width < 900 ? 'column' : 'row-reverse');
        assert.equal(page.scrollWidth, width, `No horizontal overflow at ${width}px: ${page.overflow.join(', ')}`);
        if (axe && [375, 1440].includes(width)) {
            const { exceptionDetails: injectionError } = await call('Runtime.evaluate', { expression: axe });
            assert(!injectionError, 'Could not load axe-core');
            const { result: audit, exceptionDetails: auditError } = await call('Runtime.evaluate', {
                expression: 'axe.run().then(({ violations }) => violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })))',
                returnByValue: true,
                awaitPromise: true,
            });
            assert(!auditError, 'Axe audit failed to run');
            assert.deepEqual(audit.value, [], `Accessibility violations at ${width}px`);
            console.log(`${width}px: no axe-core accessibility violations`);
        }
        if (screenshots) {
            const options = { format: 'png' };
            if (captureMode === '--full-main') {
                options.captureBeyondViewport = true;
                options.clip = { x: 0, y: 0, width, height: page.mainHeight, scale: 1 };
            }
            const { data } = await call('Page.captureScreenshot', options);
            await writeFile(join(screenshots, `blogora-${width}.png`), Buffer.from(data, 'base64'));
        }
        console.log(`${width}px: ${page.direction}, all images loaded, no horizontal overflow`);
    }
} finally {
    socket?.close();
    await stop();
}
