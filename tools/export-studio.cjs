const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const asset = (name) => path.join(root, 'assets', name);
const download = (name) => path.join(root, 'downloads', name);
const dataUri = (filename, mime) => `data:${mime};base64,${fs.readFileSync(filename).toString('base64')}`;
const studio = dataUri(asset('studio.svg'), 'image/svg+xml');
const arabic = dataUri(asset('fonts/plex-ar-600.woff2'), 'font/woff2');
const covers = [
  ['00-Universal', 2400, 900, 322, 299, 112, 1190, 38, 1140],
  ['01-WhatsApp-Business', 1920, 880, 180, 210, 94, 1058, 15, 860],
  ['02-LinkedIn', 1584, 396, 346, 115, 62, 902, -5, 574],
  ['03-X', 1500, 500, 251, 140, 68, 848, 20, 625],
  ['04-Facebook', 1640, 720, 262, 210, 75, 861, 84, 654],
  ['05-YouTube', 2560, 1440, 625, 645, 74, 1341, 500, 640],
  ['06-Twitch', 1200, 480, 135, 137, 60, 690, 45, 486],
  ['07-Widescreen', 1920, 1080, 161, 360, 98, 952, 171, 900],
  ['08-Square-Post', 1080, 1080, 139, 120, 100, 81, 342, 923],
];

async function renderCover(page, spec, filename) {
  const [name, width, height, textX, textY, size, artX, artY, artWidth] = spec;
  await page.setViewportSize({ width, height });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>
    @font-face{font-family:Plex;src:url('${arabic}');font-weight:600}*{box-sizing:border-box}body{margin:0;overflow:hidden;color:#fbf5f1;background:radial-gradient(ellipse at 91% 44%,#453549 0%,transparent 49%),radial-gradient(ellipse at 7% 112%,#24284c 0%,transparent 51%),#191828;height:100vh;font-family:'Segoe UI',Arial,sans-serif}
    img{position:absolute;left:${artX}px;top:${artY}px;width:${artWidth}px}.words{position:absolute;left:${textX}px;top:${textY}px;font-size:${size}px}.role{font-size:.275em;line-height:1.32;color:#dfcddc;display:flex;gap:.7em;align-items:center}.role:before{content:'';width:1.2em;height:2px;background:#edb088}h1{font-size:1em;line-height:1.14;font-weight:600;letter-spacing:-.055em;margin:.14em 0 .08em;white-space:nowrap}p{font:600 .40em/1.5 Plex,'Segoe UI',sans-serif;text-align:left;color:#edba98;margin:0}
  </style><img src="${studio}" alt=""><div class="words"><div class="role">Web &amp; mobile developer</div><h1>Yasser Al-Saman</h1><p lang="ar" dir="rtl">من الورق إلى الشاشة.</p></div></html>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode()));
  });
  const text = await page.locator('.words').boundingBox();
  if (text.x + text.width > width || text.y + text.height > height) throw Error(`Text cropped in ${name}`);
  if (
    name === '05-YouTube' &&
    (text.x < 509 || text.x + text.width > 2051 || text.y < 509 || text.y + text.height > 931)
  )
    throw Error('Outside phone crop');
  await page.screenshot({ path: filename, ...(filename.endsWith('.jpg') ? { quality: 94 } : {}) });
}

async function main() {
  const output = process.argv[2] && path.resolve(process.argv[2]);
  if (!output) throw Error('Usage: node tools/export-studio.cjs OUTPUT_FOLDER [original-portrait.png]');
  const original = process.argv[3] ? path.resolve(process.argv[3]) : asset('portrait.webp');
  if (!['.png', '.webp'].includes(path.extname(original).toLowerCase()))
    throw Error('Use a PNG or WebP portrait');
  const profileName = 'Profile-Violet' + path.extname(original).toLowerCase();
  const coverDir = path.join(output, 'Covers');
  fs.mkdirSync(coverDir, { recursive: true });
  fs.mkdirSync(download('.'), { recursive: true });
  const options = process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {};
  const browser = await chromium.launch(options);
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(path.join(root, 'cv.html')).href);
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: download('Yasser-Al-Saman-CV.pdf'),
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    await page.emulateMedia({ media: 'screen' });
    for (const spec of covers) {
      await renderCover(page, spec, path.join(coverDir, spec[0] + '.jpg'));
      if (spec[0] === '02-LinkedIn') await page.screenshot({ path: asset('linkedin-banner.png') });
    }
    await renderCover(
      page,
      ['social-preview', 1200, 630, 78, 198, 66, 597, 86, 588],
      asset('studio-cover.jpg'),
    );
    const wa = dataUri(path.join(coverDir, '01-WhatsApp-Business.jpg'), 'image/jpeg');
    const portrait = dataUri(original, 'image/' + path.extname(original).slice(1));
    await page.setViewportSize({ width: 1200, height: 790 });
    await page.setContent(
      `<style>*{box-sizing:border-box}body{margin:0;background:#151521}header{height:550px;background:center/cover url('${wa}');border-bottom:2px solid #504557}img{display:block;width:386px;height:386px;position:absolute;top:300px;left:407px;border-radius:50%;border:9px solid #151521}p{position:absolute;top:704px;width:100%;text-align:center;color:#e9dee8;font:600 28px 'Segoe UI',sans-serif;margin:0}</style><header></header><img src="${portrait}" alt=""><p>Yasser Al-Saman</p>`,
    );
    await page.locator('img').evaluate((image) => image.decode());
    await page.screenshot({ path: path.join(output, 'Preview-WhatsApp.jpg'), quality: 93 });
  } finally {
    await browser.close();
  }
  fs.copyFileSync(original, path.join(output, profileName));
  fs.copyFileSync(download('Yasser-Al-Saman-CV.pdf'), path.join(output, 'Yasser-Al-Saman-CV.pdf'));
  fs.copyFileSync(path.join(__dirname, 'kit-ar.txt'), path.join(output, 'START-HERE-AR.txt'));
  const files = [
    profileName,
    'Yasser-Al-Saman-CV.pdf',
    'Preview-WhatsApp.jpg',
    'START-HERE-AR.txt',
    ...covers.map((spec) => 'Covers/' + spec[0] + '.jpg'),
  ];
  const zipScript =
    "from zipfile import ZipFile,ZIP_DEFLATED\nfrom pathlib import Path\nimport sys\nwith ZipFile(sys.argv[1],'w',ZIP_DEFLATED) as archive:\n for name in sys.argv[3:]: archive.write(Path(sys.argv[2])/name,name)";
  execFileSync(process.env.PYTHON || 'python', [
    '-c',
    zipScript,
    download('Yasser-Studio-Kit.zip'),
    output,
    ...files,
  ]);
  console.log(`Exported ${covers.length} covers, a profile preview, the résumé and the ZIP.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
