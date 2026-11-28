import { copyFile, readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('out');
const required = [
  'index.html',
  'cv/index.html',
  'downloads/Yasser-Al-Saman-CV.pdf',
  'projects/network-management/index.html',
  'projects/serverplus/index.html',
  'projects/portfolio/index.html',
  'projects/yasser-bot/index.html',
  'projects/release-notes/index.html',
];
for (const file of required)
  if (!(await stat(path.join(root, file))).size) throw Error(`Missing output: ${file}`);
for (const entry of await readdir(root, { recursive: true })) {
  if (/\.zip$|linkedin-banner|export-studio|studio-kit/i.test(entry))
    throw Error(`Unexpected personal asset: ${entry}`);
  const parts = entry.split(path.sep);
  const segment = parts.findIndex((part) => part.startsWith('__next.'));
  if (process.platform === 'win32' && entry.endsWith('.txt') && segment >= 0 && segment < parts.length - 1) {
    const browserName = parts.slice(segment).join('.');
    await copyFile(path.join(root, entry), path.join(root, ...parts.slice(0, segment), browserName));
  }
}
const downloads = await readdir(path.join(root, 'downloads'));
if (downloads.length !== 1 || downloads[0] !== 'Yasser-Al-Saman-CV.pdf')
  throw Error('Unexpected public downloads');
let portfolioMail;
for (const entry of ['index.html', 'cv/index.html']) {
  const html = await readFile(path.join(root, entry), 'utf8');
  const match = html.match(/href="(mailto:[^"\s]+)"/i);
  if (!match || (portfolioMail && match[1] !== portfolioMail))
    throw Error(`Inconsistent contact in ${entry}`);
  portfolioMail = match[1];
}
const networkPage = await readFile(path.join(root, 'projects/network-management/index.html'), 'utf8');
if (!networkPage.includes('id="packet-path"') || networkPage.includes('الشيفرة على GitHub'))
  throw Error('Academic project must show the educational diagram without a source-code claim');
const releasePage = await readFile(path.join(root, 'projects/release-notes/index.html'), 'utf8');
for (const name of ['DEPLOYMENT.ar.md', 'RELEASE-MANIFEST.txt', 'RELEASE-CHECKSUMS.txt'])
  if (!new RegExp('href="https://github.com/[^" ]+/blob/[a-f0-9]{40}/' + name.replaceAll('.', '[.]') + '"').test(releasePage))
    throw Error('Missing pinned release document: ' + name);
console.log('Verified public routes, contact links and PDF-only downloads.');
