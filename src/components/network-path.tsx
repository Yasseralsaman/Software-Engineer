import { Icon } from './icon';

export const networkStops = [
  { icon: 'laptop', title: 'جهاز المستخدم', detail: 'بعد معرفة عنوان الخادم، يرسل الجهاز الحزمة إلى بوابة الشبكة المحلية.' },
  { icon: 'router', title: 'الموجّه', detail: 'يختار الخطوة التالية نحو شبكة الخادم. قد تعبر الحزمة عدة موجّهات في الطريق.' },
  { icon: 'server', title: 'الخادم', detail: 'يستقبل التطبيق الطلب ويرسل استجابة. ليس شرطًا أن تسلك الاستجابة الطريق نفسه.' },
] as const;

export function NetworkPathPreview() {
  return (
    <figure className="network-preview">
      <figcaption>
        <strong>رحلة طلب ويب</strong>
        <span>رسم تعليمي، وليس مخطط نظام التخرّج.</span>
      </figcaption>
      <ol aria-label="المحطات بالترتيب">
        {networkStops.map((stop) => (
          <li key={stop.icon}>
            <span className="network-node"><Icon name={stop.icon} width="30" height="30" /></span>
            <span>{stop.title}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
