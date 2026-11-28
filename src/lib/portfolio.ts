export const profile = {
  name: 'ياسر السمان',
  latinName: 'Yasser Al-Saman',
  email: 'eng.yasser066@gmail.com',
  github: 'https://github.com/Yasseralsaman',
  whatsapp: 'https://wa.me/967784888066',
  telegram: 'https://t.me/S88_Y',
  site: 'https://yasseralsaman.github.io/Software-Engineer',
} as const;

export const publicFile = (file: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? '/Software-Engineer'}/${file}`;
export const cvFile = publicFile('downloads/Yasser-Al-Saman-CV.pdf');
export const contactLink = `mailto:${profile.email}`;
export const categories = ['الكل', 'تطوير الويب', 'الأتمتة', 'التوثيق'] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Exclude<Category, 'الكل'>;
  subtitle: string;
  summary: string;
  role: string;
  stack: string[];
  repo: string;
  live?: string;
  question: string;
  decision: string;
  result: string;
  evidence: string[];
};

export const projects: Project[] = [
  {
    slug: 'serverplus',
    title: 'ServerPlus',
    category: 'تطوير الويب',
    subtitle: 'واجهة عربية لخدمات الاستضافة',
    summary: 'من مقارنة خطط الاستضافة إلى فتح الحساب: موقع متعدد الصفحات يوضّح للزائر أين يذهب في كل خطوة.',
    role: 'تطوير واجهات الويب',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    repo: `${profile.github}/ServerPlus`,
    live: 'https://yasseralsaman.github.io/ServerPlus/',
    question: 'كيف يقارن الزائر بين خدمات استضافة تختلف في المساحة والموارد والدعم؟',
    decision:
      'فصلت تعريف الخدمة عن تفاصيلها. تجمع صفحة الخدمات المواصفات المتشابهة في بطاقات، بينما بقيت صفحات الدخول والتسجيل والتواصل مستقلة.',
    result:
      'على الحاسوب تظهر الخطط جنبًا إلى جنب، وعلى الهاتف تتحول المقارنة إلى قراءة متتابعة. المشروع واجهة عرض، وليس منصة فوترة أو استضافة فعلية.',
    evidence: ['صفحة للخدمات والمواصفات', 'واجهتا الدخول وإنشاء الحساب', 'تخطيط يتكيّف مع عرض الشاشة'],
  },
  {
    slug: 'portfolio',
    title: 'موقع أعمالي',
    category: 'تطوير الويب',
    subtitle: 'ملف مهني مبني بمكوّنات React',
    summary: 'موقع عربي يربط كل مشروع بقراراته وشيفرته، ويولّد الصفحات مسبقًا بدل انتظار خادم عند كل زيارة.',
    role: 'التصميم والتطوير',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    repo: `${profile.github}/Software-Engineer`,
    question: 'كيف أعرض شغلي بتفاصيل كافية من غير أن تتحول الصفحة الأولى إلى سيرة طويلة؟',
    decision:
      'استخدمت مسارات Next.js المستقلة لدراسات المشاريع، ونموذج بيانات مكتوبًا بـTypeScript. تُبنى الصفحات مسبقًا؛ ويعمل React في المتصفح لأدوات مثل تصفية الأعمال وتبديل المعاينة.',
    result:
      'يمكن مشاركة رابط أي دراسة مباشرة. وتقرأ الصفحة والسيرة بيانات التواصل نفسها، فيما تنشر GitHub Actions ناتج البناء فقط إلى GitHub Pages.',
    evidence: ['مسار ثابت لكل دراسة', 'بيانات مشتركة للسيرة والموقع', 'تصدير ثابت ونشر آلي'],
  },
  {
    slug: 'yasser-bot',
    title: 'Yasser Bot',
    category: 'الأتمتة',
    subtitle: 'تخصيص بوت واتساب مفتوح المصدر',
    summary: 'تجربة لفهم دورة الأمر داخل بوت واتساب، من استقبال الرسالة إلى تنفيذ الأمر وإدارة الجلسة.',
    role: 'تخصيص مشروع مفتوح المصدر',
    stack: ['Node.js', 'JavaScript', 'Baileys'],
    repo: `${profile.github}/Yasser_bot`,
    question: 'كيف أغيّر سلوك بوت قائم من دون بناء طبقة الاتصال من الصفر؟',
    decision:
      'بدأت من نسخة مشتقة من KnightBot-Mini، ودرست إعدادات التشغيل ومسار الأوامر والجلسات داخل المشروع.',
    result:
      'المستودع يوثّق نسخة التخصيص التي أعمل عليها. البنية الأصلية تعود إلى المشروع الذي اشتُقّت منه النسخة.',
    evidence: ['نسخة مشتقة من KnightBot-Mini', 'تتبّع الأوامر والجلسات', 'إعداد تشغيل Node.js'],
  },
  {
    slug: 'release-notes',
    title: 'إصدارات Codex Manager',
    category: 'التوثيق',
    subtitle: 'دليل إصدار وتحقّق قابل للمراجعة',
    summary:
      'تنظيم خطوات التحقق والمزامنة والنشر بحيث يستطيع القارئ معرفة ما تحتويه النسخة وما الذي عليه مراجعته.',
    role: 'توثيق إجراءات الإصدار',
    stack: ['Markdown', 'Git', 'Checksums'],
    repo: `${profile.github}/Managment-Codex-Releases`,
    question: 'كيف يعرف القارئ أن ملفات الإصدار التي لديه هي الملفات المقصودة؟',
    decision: 'فصلت دليل النشر عن تعليمات التحقق والمزامنة، مع قائمة بملفات الإصدار وملف لقيم التحقق.',
    result:
      'توجد نقطة مرجعية لكل خطوة: ما الذي سيُنشر، وكيف يُراجع، وأين توجد تعليمات المزامنة. العمل هنا توثيق للإصدارات، لا ادّعاء ببناء المنتج الأصلي.',
    evidence: ['دليل نشر بالعربية', 'قائمة بمحتوى الإصدار', 'ملف للتحقق من سلامة الملفات'],
  },
];

export const education = [
  {
    period: 'منذ 2024',
    program: 'بكالوريوس تقنية المعلومات',
    place: 'كلية الحاسوب · جامعة صنعاء',
    detail: 'مسار هندسة البرمجيات، السنة الثالثة.',
  },
  {
    period: '2023 – 2024',
    program: 'دبلوم هندسة البرمجيات',
    place: 'أكاديمية البرمجة المتقدمة',
    detail: 'مشروع التخرج: نظام إدارة شبكات متكامل.',
  },
];
export const skills = [
  {
    group: 'الويب والخادم',
    tools: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS'],
  },
  { group: 'الهاتف والبرمجة', tools: ['Flutter', 'Dart', 'C#'] },
  { group: 'البيانات والأدوات', tools: ['SQL', 'Supabase', 'Git', 'Docker', 'Linux'] },
];
