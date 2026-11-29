import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ResumeEducation, ResumeFolio, ResumeHeader, ResumeNav, ResumeProjects, type Edition } from '@/components/resume-parts';
import { projects, training } from '@/lib/portfolio';
import editions from '@/lib/resume-editions.json';
import '../resume.css';

type Track = Exclude<Edition, 'full'>;
type Props = { params: Promise<{ track: string }> };

const tracks = {
  networking: {
    role: 'طالب تقنية معلومات · تدريب في شبكات الحاسوب',
    intro: 'أدرس تقنية المعلومات في جامعة صنعاء وأبحث عن فرصة تدريب في الشبكات. يهمّني فهم ما يحدث بين جهاز المستخدم والخادم، وتطبيق ما درستُه في التوجيه والتبديل وأمن الشبكات.',
    projects: ['network-management', 'release-notes'],
    skills: [
      ['الشبكات', 'التوجيه والتبديل، أساسيات أمن الشبكات، وشرح مسار الحزم بين الشبكات.'],
      ['الأنظمة والبرمجة', 'Linux وPython ضمن دراستي للأنظمة وتطوير البرمجيات.'],
      ['التوثيق', 'توثيق خطوات النشر والتحقق من ملفات الإصدار باستخدام Git وMarkdown.'],
    ],
    courses: ['CCNA2 Routing & Switching', 'CCNA1 Security', 'Cisco CCNA3'],
  },
  web: {
    role: 'مطوّر واجهات ويب · طالب تقنية معلومات',
    intro: 'أبني واجهات عربية تراعي اتجاه القراءة وتغيّر حجم الشاشة. من أعمالي صفحة لمقارنة خطط الاستضافة وملف أعمال يتيح تصفّح المشاريع حسب المجال ومشاركة كل دراسة برابط مستقل.',
    projects: ['serverplus', 'portfolio'],
    skills: [
      ['بناء الواجهات', 'HTML وCSS وJavaScript وBootstrap لتخطيط صفحات متجاوبة.'],
      ['مكوّنات الويب', 'React وNext.js وTypeScript، مع Tailwind CSS لتنسيق الواجهات.'],
      ['النشر', 'إدارة الشيفرة باستخدام Git ونشر صفحات ثابتة باستخدام GitHub Actions.'],
    ],
    courses: ['Full Stack Web Development', 'React.js', 'TypeScript'],
  },
} satisfies Record<Track, { role: string; intro: string; projects: string[]; skills: string[][]; courses: string[] }>;

function isTrack(value: string): value is Track {
  return Object.hasOwn(tracks, value);
}

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(tracks).map((track) => ({ track }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track } = await params;
  if (!isTrack(track)) notFound();
  return { title: `سيرة ${editions[track].label}` };
}

export default async function ApplicationResume({ params }: Props) {
  const { track } = await params;
  if (!isTrack(track)) notFound();
  const focus = tracks[track];
  const selectedProjects = focus.projects.map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    if (!project) throw new Error(`Unknown project: ${slug}`);
    return project;
  });
  const courses = training.flatMap((group) => group.courses);
  return (
    <div className="resume-surface">
      <ResumeNav edition={track} />
      <main className="resume-sheet">
        <article className="resume-leaf cv-application" aria-labelledby="cv-name">
          <ResumeHeader role={focus.role} compact />
          <section className="cv-section">
            <h2>الملف المهني</h2>
            <p>{focus.intro}</p>
          </section>
          <ResumeProjects items={selectedProjects} title="مشاريع مختارة" />
          <section className="cv-section">
            <h2>المهارات ذات الصلة</h2>
            <dl className="cv-focus-skills">
              {focus.skills.map(([label, detail]) => (
                <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </section>
          <ResumeEducation />
          <section className="cv-section">
            <h2>دورات مختارة</h2>
            <ul className="cv-focus-courses">
              {focus.courses.map((name) => {
                const course = courses.find((item) => item.name === name);
                if (!course) throw new Error(`Unknown course: ${name}`);
                return <li key={name}><bdi lang="en">{name}</bdi>{course.period && <> <small>({course.period})</small></>}</li>;
              })}
            </ul>
          </section>
          <ResumeFolio edition={track} page={1} />
        </article>
      </main>
    </div>
  );
}
