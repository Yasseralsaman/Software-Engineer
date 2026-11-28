import { Icon } from './icon';

const releaseFiles = 'https://github.com/Yasseralsaman/Managment-Codex-Releases/blob/58abecec0d93ed1b5a9d6cf6ad93821a4ac9d76b';

const stops = [
  { icon: 'laptop', title: 'جهاز المستخدم', detail: 'بعد معرفة عنوان الخادم، يرسل الجهاز الحزمة إلى بوابة الشبكة المحلية.' },
  { icon: 'router', title: 'الموجّه', detail: 'يختار الخطوة التالية نحو شبكة الخادم. قد تعبر الحزمة عدة موجّهات في الطريق.' },
  { icon: 'server', title: 'الخادم', detail: 'يستقبل التطبيق الطلب ويرسل استجابة. ليس شرطًا أن تسلك الاستجابة الطريق نفسه.' },
] as const;

export function NetworkSketch() {
  return (
    <figure className="case-exhibit" aria-labelledby="packet-path">
      <figcaption>
        <h2 id="packet-path">كيف يصل طلب إلى موقع خارج شبكتك؟</h2>
        <p>مثال تعليمي مبسّط، وليس مخطط البنية الفعلية لمشروع الدبلوم.</p>
      </figcaption>
      <ol className="network-stops">
        {stops.map((stop, index) => (
          <li key={stop.icon}>
            <div><Icon name={stop.icon} width="28" height="28" /><span>{index + 1} / 3</span></div>
            <h3>{stop.title}</h3>
            <p>{stop.detail}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const documents = [
  ['DEPLOYMENT.ar.md', 'دليل النشر', 'اقرأ خطوات تجهيز الخدمة وتشغيلها.'],
  ['RELEASE-MANIFEST.txt', 'قائمة محتويات الإصدار', 'ابحث عن اسم الملف وحجمه بالبايت.'],
  ['RELEASE-CHECKSUMS.txt', 'بصمات الملفات', 'طابق قيمة SHA-256 مع بصمة النسخة التي لديك.'],
] as const;

export function ReleaseEvidence() {
  return (
    <section className="case-exhibit" aria-labelledby="release-proof">
      <h2 id="release-proof">مثال موثّق من الإصدار 1.0.1</h2>
      <p>كيف يراجع القارئ ملفًا واحدًا؟ ابدأ بدليل النشر، ثم ارجع إلى سجلي الإصدار نفسه.</p>
      <ul className="release-docs">
        {documents.map(([file, label, detail]) => (
          <li key={file}>
            <a href={releaseFiles + '/' + file}>{label} <Icon name="external" width="15" /></a>
            <bdi>{file}</bdi><p>{detail}</p>
          </li>
        ))}
      </ul>
      <p>ملف <bdi>DEPLOYMENT.ar.md</bdi> حجمه <bdi>14,556</bdi> بايت. بصمة محتواه تطابق القيمة المنشورة في القائمة:</p>
      <code className="release-hash" dir="ltr">44923399FEF3982EA5D2953A41DDE86E04B506397CDACCF75DB8B41C0DBA0F9B</code>
      <p>تطابق البصمة يعني أن البايتات هي نفسها؛ لا يُعد توقيعًا على هوية الناشر أو ضمانًا لأمان البرنامج.</p>
    </section>
  );
}
