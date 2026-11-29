import editions from './resume-editions.json';

export const profile = {
  name: 'ياسر السمان',
  latinName: 'Yasser Al-Saman',
  email: 'eng.yasser066@gmail.com',
  portfolioUrl: 'https://engyasser066.vercel.app',
  github: 'https://github.com/Yasseralsaman',
  whatsapp: 'https://wa.me/967784888066',
  telegram: 'https://t.me/S88_Y',
  site: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yasseralsaman.github.io/Software-Engineer',
} as const;

export const publicFile = (file: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? '/Software-Engineer'}/${file}`;
export const cvFile = publicFile(`downloads/${editions.full.filename}`);
export const contactLink = `mailto:${profile.email}`;
export const otherProfiles = [
  { name: 'إنستغرام', url: 'https://www.instagram.com/i2_8u' },
  { name: 'فيسبوك', url: 'https://www.facebook.com/share/1AvpAZfAjd/' },
  { name: 'X', url: 'https://x.com/776468641y' },
  { name: 'Pinterest', url: 'https://pin.it/3lHsz9ydt' },
];
export const categories = ['الكل', 'الشبكات', 'تطوير الويب', 'الأتمتة', 'التوثيق'] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Exclude<Category, 'الكل'>;
  subtitle: string;
  summary: string;
  cvSummary: string;
  role: string;
  stack: string[];
  repo?: string;
  headings?: [string, string, string];
  live?: string;
  question: string;
  decision: string;
  result: string;
  evidence: string[];
};

export const projects: Project[] = [
  {
    slug: 'network-management',
    title: 'نظام إدارة الشبكات',
    category: 'الشبكات',
    subtitle: 'مشروع تخرّج دبلوم هندسة البرمجيات',
    summary: 'في أكاديمية البرمجة المتقدمة درست التوجيه والتبديل وأمن الشبكات. واختتمت الدبلوم بمشروع يجمع بين إدارة الشبكات وتطوير الأنظمة.',
    role: 'مشروع تخرّج الدبلوم',
    cvSummary: 'كان نظام إدارة الشبكات مشروع تخرّجي في تخصص تطوير الأنظمة والشبكات. أشرح في صفحة المشروع، برسم تعليمي مستقل، كيف ينتقل طلب الويب من جهاز المستخدم عبر الموجّه إلى الخادم.',
    stack: [],
    headings: ['عن المشروع', 'ما علاقة الشبكات بدراستي؟', 'ما الذي يعرضه الرسم؟'],
    question: 'اختتمت دبلوم هندسة البرمجيات بمشروع نظام إدارة شبكات متكامل. وهو الجانب من مساري الذي يجمع اهتمامي بالبرمجة واهتمامي بكيفية اتصال الأجهزة.',
    decision: 'درست التوجيه والتبديل وأمن الشبكات. تساعدني هذه الموضوعات على التمييز بين وظيفة البرنامج الذي يراه المستخدم ووظيفة الشبكة التي تنقل طلبه.',
    result: 'الرسم التالي مثال تعليمي لمسار طلب ويب. ليس لقطة من النظام أو وصفًا للبنية التي نُفّذ بها؛ لم أنشر هنا شيفرة المشروع أو لقطات تشغيله.',
    evidence: ['دبلوم هندسة البرمجيات', 'أكاديمية البرمجة المتقدمة', 'فترة الدبلوم: 2023–2024'],
  },
  {
    slug: 'serverplus',
    title: 'ServerPlus',
    category: 'تطوير الويب',
    subtitle: 'واجهة عربية لخدمات الاستضافة',
    summary: 'من مقارنة خطط الاستضافة إلى فتح الحساب: موقع متعدد الصفحات يوضّح للزائر أين يذهب في كل خطوة.',
    role: 'تطوير واجهات الويب',
    cvSummary:
      'طوّرت موقعًا عربيًا متعدد الصفحات لخدمات الاستضافة. تعرض صفحة الخدمات الخطط جنبًا إلى جنب على الحاسوب وفي عمود واحد على الهاتف، مع صفحات مستقلة للتواصل والدخول وإنشاء الحساب.',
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
    cvSummary:
      'بنيت ملف أعمال متجاوبًا يدعم العربية، مع تصفية المشاريع وصفحة مستقلة لكل دراسة. تُولَّد الصفحات مسبقًا وتُنشر تلقائيًا من GitHub، وتستخدم السيرة والموقع مصدر بيانات واحدًا.',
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
    cvSummary:
      'خصّصت نسخة مشتقة من KnightBot-Mini لدراسة مسار أوامر بوت واتساب من استقبال الرسالة إلى تنفيذ الأمر، وإعداد التشغيل وإدارة الجلسات.',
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
    title: 'توثيق إصدارات Codex Manager',
    category: 'التوثيق',
    subtitle: 'دليل إصدار وتحقّق قابل للمراجعة',
    summary:
      'تنظيم خطوات التحقق والمزامنة والنشر بحيث يستطيع القارئ معرفة ما تحتويه النسخة وما الذي عليه مراجعته.',
    role: 'توثيق إجراءات الإصدار',
    cvSummary:
      'وثّقت خطوات النشر والمزامنة والنسخ الاحتياطي. نظّمت قائمة ملفات الإصدار وقيم التحقق حتى يستطيع القارئ مراجعة محتوى النسخة وسلامة ملفاتها.',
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
    detail: 'السنة الثالثة، مسار هندسة البرمجيات. تركيز دراسي على تطوير البرمجيات وقواعد البيانات والشبكات.',
  },
  {
    period: '2023 – 2024',
    program: 'دبلوم هندسة البرمجيات',
    place: 'أكاديمية البرمجة المتقدمة',
    detail: 'تخصص تطوير الأنظمة والشبكات. مشروع التخرج: نظام إدارة شبكات متكامل.',
  },
];
export const skills = [
  {
    group: 'لغات البرمجة',
    tools: ['Python', 'C++', 'Java', 'C#', 'PHP', 'JavaScript', 'TypeScript', 'Dart', 'Assembly'],
  },
  {
    group: 'تطوير الويب والخادم',
    tools: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'Bootstrap'],
  },
  { group: 'الهاتف والبرمجة المرئية', tools: ['Flutter', 'Dart', 'C#', 'Visual Programming'] },
  { group: 'البيانات والواجهات البرمجية', tools: ['SQL', 'Supabase', 'Database Design', 'API Development'] },
  { group: 'الأنظمة والشبكات والأمن', tools: ['Linux', 'Kali Linux', 'Networking', 'Cybersecurity'] },
  {
    group: 'الأدوات ومنهجيات التطوير',
    tools: ['Git', 'GitHub', 'Docker', 'GitHub Actions', 'Agile Methodologies', 'DevOps'],
  },
];

export type TrainingCourse = { name: string; period?: string };
export const training: { group: string; courses: TrainingCourse[] }[] = [
  {
    group: 'الشبكات والأمن السيبراني',
    courses: [
      { name: 'CCNA1 Security', period: '2025' },
      { name: 'CCNA2 Routing & Switching', period: '2025' },
      { name: 'CCNA CyberOps', period: '2023' },
      { name: 'Cisco CCNA3', period: '2026' },
      { name: 'Kali Linux Ethical Hacking', period: '2023' },
    ],
  },
  {
    group: 'البرمجة وتطوير الأنظمة',
    courses: [
      { name: 'Python Professional', period: '2025' },
      { name: 'Full Stack Web Development', period: '2024' },
      { name: 'Database Administrator', period: '2024' },
      { name: 'React.js' },
      { name: 'Next.js' },
      { name: 'Node.js' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
      { name: 'Flutter & Dart' },
      { name: 'Supabase' },
      { name: 'C# & Visual Programming' },
    ],
  },
  { group: 'اللغة الإنجليزية', courses: [{ name: 'Professional English', period: '2023–2024' }] },
];

export const languages = [
  { name: 'العربية', detail: 'لغة التواصل وكتابة المحتوى والواجهات العربية.' },
  { name: 'الإنجليزية', detail: 'دورة Professional English لمدة 14 شهرًا.', period: '2023–2024' },
];
