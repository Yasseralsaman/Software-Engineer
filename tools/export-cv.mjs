import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir, copyFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import editions from '../src/lib/resume-editions.json' with { type: 'json' };

import { basePath as base } from './hosting.mjs';
const root = path.resolve('out');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};
const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (!pathname.startsWith(base + '/')) {
    res.writeHead(404).end();
    return;
  }
  const relative = pathname.slice(base.length + 1) + (pathname.endsWith('/') ? 'index.html' : '');
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const bytes = await readFile(file);
    res
      .writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' })
      .end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch(process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {});
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.emulateMedia({ media: 'print' });
  await mkdir('public/downloads', { recursive: true });
  await mkdir(path.join(root, 'downloads'), { recursive: true });
  for (const { route, filename, pages } of Object.values(editions)) {
    const response = await page.goto(`http://127.0.0.1:${server.address().port}${base}${route}`);
    if (!response?.ok()) throw Error(`Could not load ${route}`);
    await page.locator('.resume-sheet').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.resume-sheet img').evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
    const bytes = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
    const count = bytes.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0;
    if (count !== pages) throw Error(`${filename}: expected ${pages} pages, got ${count}`);
    const filenamePublic = path.join('public', 'downloads', filename);
    await writeFile(filenamePublic, bytes);
    await copyFile(filenamePublic, path.join(root, 'downloads', filename));
    console.log(`${filename}: ${count} page(s)`);
  }
} finally {
  await browser?.close();
  server.close();
}
