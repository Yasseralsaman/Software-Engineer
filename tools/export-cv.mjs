import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';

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
  await page.goto(`http://127.0.0.1:${server.address().port}${base}/cv/`);
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.resume-sheet').waitFor();
  await page
    .locator('.resume-sheet img')
    .evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
  await mkdir('public/downloads', { recursive: true });
  await page.pdf({
    path: 'public/downloads/Yasser-Al-Saman-CV.pdf',
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  await copyFile(
    'public/downloads/Yasser-Al-Saman-CV.pdf',
    path.join(root, 'downloads', 'Yasser-Al-Saman-CV.pdf'),
  );
} finally {
  await browser?.close();
  server.close();
}
