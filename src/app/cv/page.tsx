import type { Metadata } from 'next';
import Link from 'next/link';
import { contactLink, cvFile, education, profile, projects, skills } from '@/lib/portfolio';
import './resume.css';

export const metadata: Metadata = { title: 'السيرة الذاتية' };

export default function Resume() {
  return (
    <div className="resume-surface">
      <nav className="resume-nav" aria-label="خيارات السيرة">
        <Link href="/">العودة إلى الموقع</Link>
        <a href={cvFile} download>
          تحميل PDF
        </a>
      </nav>
      <main className="resume-sheet">
        <header>
          <p dir="ltr" className="resume-latin">
            {profile.latinName}
          </p>
          <h1>{profile.name}</h1>
          <p className="resume-role">طالب هندسة البرمجيات · مطوّر ويب وتطبيقات هاتف</p>
          <p className="resume-contact">
            <a href={contactLink}>
              <bdi>{profile.email}</bdi>
            </a>
            <a href={profile.github}>
              <bdi>github.com/Yasseralsaman</bdi>
            </a>
            <a href={profile.whatsapp}>
              واتساب: <bdi>+967 784 888 066</bdi>
            </a>
          </p>
        </header>
        <section>
          <h2>نبذة مهنية</h2>
          <p>
            طالب سنة ثالثة في كلية الحاسوب بجامعة صنعاء. أطوّر واجهات عربية متجاوبة للويب وأدرس تطبيقات
            الهاتف. أهتم بتنظيم الشيفرة، وربط الواجهات بالبيانات، وتوثيق قرارات التنفيذ.
          </p>
        </section>
        <section>
          <h2>مشاريع مختارة</h2>
          {projects.map((project) => (
            <article key={project.slug}>
              <h3>
                <a href={project.repo}>
                  <bdi>{project.title}</bdi> — {project.role}
                </a>
              </h3>
              <p>
                {project.slug === 'portfolio'
                  ? 'ملف أعمال مبني باستخدام Next.js وReact وTypeScript وTailwind CSS، مع صفحات مشاريع مولّدة مسبقًا ونشر آلي.'
                  : project.summary}
              </p>
            </article>
          ))}
        </section>
        <section>
          <h2>التعليم</h2>
          {education.map((item) => (
            <article key={item.program}>
              <h3>{item.program}</h3>
              <p>
                {item.place} · {item.period}. {item.detail}
              </p>
            </article>
          ))}
        </section>
        <section>
          <h2>المهارات التقنية</h2>
          <dl>
            {skills.map((item) => (
              <div key={item.group}>
                <dt>{item.group}</dt>
                <dd>
                  <bdi>{item.tools.join(' · ')}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>التعلّم الإضافي</h2>
          <p>
            دورات في شبكات سيسكو وأمنها، وتطوير الويب الشامل، وPython، وإدارة قواعد البيانات واللغة
            الإنجليزية.
          </p>
        </section>
      </main>
    </div>
  );
}
