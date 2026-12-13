// Makes public/cv/santosh-sarangapani-cv.pdf from the /cv page, so the PDF and
// the online CV always match. Run after editing site.js:  npm run cv:pdf
// Needs Google Chrome on this computer (not needed on Netlify).
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'cv', 'santosh-sarangapani-cv.pdf');
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome}. Set CHROME_PATH.`);

const port = 4319;
const server = spawn('npx', ['vite', 'preview', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore' });
try {
  for (let i = 0; i < 40; i += 1) {
    try { if ((await fetch(`http://localhost:${port}/cv/`)).ok) break; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  mkdirSync(dirname(out), { recursive: true });
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--force-prefers-reduced-motion',
    '--virtual-time-budget=5000', `--print-to-pdf=${out}`, `http://localhost:${port}/cv/`,
  ], { stdio: 'ignore' });
  console.log(`CV saved to ${out}`);
} finally {
  server.kill();
}
