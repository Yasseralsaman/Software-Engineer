import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CourseList, LanguageList, SkillList } from '@/components/qualifications';
import { contactLink, cvFile, education, profile, projects, publicFile } from '@/lib/portfolio';
import './resume.css';

export const metadata: Metadata = { title: 'السيرة الذاتية' };

function Folio({ number }: { number: 1 | 2 }) {
  return (
    <footer className="cv-folio">
      <span>{profile.name} · السيرة الذاتية</span>
      <span dir="ltr">{number} / 2</span>
    </footer>
  );
}

export default function Resume() {
  return (
    <div className="resume-surface">
      <nav className="resume-nav" aria-label="خيارات السيرة">
        <Link href="/">العودة إلى الموقع</Link>
        <a href="#qualifications">المهارات والدورات</a>
        <a href={cvFile} download>
          تنزيل السيرة PDF
        </a>
      </nav>
      <main className="resume-sheet">
        <article className="resume-leaf" aria-labelledby="cv-name">
          <header className="cv-mast">
            <div>
              <p className="cv-latin" lang="en" dir="ltr">
                {profile.latinName}
              </p>
              <h1 id="cv-name">{profile.name}</h1>
              <p className="cv-role">شبكات الحاسوب وتطوير البرمجيات · طالب تقنية معلومات</p>
              <p className="cv-city">صنعاء، اليمن</p>
            </div>
            <Image
              src={publicFile('media/yasser.webp')}
              width={170}
              height={170}
              loading="eager"
              alt="ياسر السمان"
              className="cv-photo"
            />
          </header>
          <address className="cv-contacts">
            <a href={contactLink}>
              <bdi>{profile.email}</bdi>
            </a>
            <a href={profile.github}>
              <bdi>github.com/Yasseralsaman</bdi>
            </a>
            <a href={profile.whatsapp}>
              واتساب <bdi>+967 784 888 066</bdi>
            </a>
            <a href={profile.telegram}>تلغرام</a>
          </address>
          <section className="cv-section">
            <h2>الملف المهني</h2>
            <p>
              أدرس تقنية المعلومات بجامعة صنعاء، مسار هندسة البرمجيات. يجمع عملي الدراسي بين إدارة الشبكات
              وتطوير البرمجيات. أبني واجهات عربية للويب والهاتف، وأوثّق إجراءات نشر البرمجيات والتحقق من ملفاتها.
            </p>
          </section>
          <section className="cv-section">
            <h2>المشاريع والتطبيق العملي</h2>
            <div className="cv-projects">
              {projects.map((project) => (
                <div className="cv-project" key={project.slug}>
                  <h3>
                    <a href={project.repo ?? `${profile.site}/projects/${project.slug}/`}>
                      <bdi>{project.title}</bdi>
                    </a>{' '}
                    <span>· {project.role}</span>
                  </h3>
                  <p>{project.cvSummary}</p>
                  {project.stack.length > 0 && (
                    <p className="cv-stack" dir="ltr" lang="en">
                      {project.stack.join('  /  ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
          <section className="cv-section">
            <h2>التعليم</h2>
            <div className="cv-schools">
              {education.map((item) => (
                <div key={item.program}>
                  <div className="cv-school-line">
                    <h3>{item.program}</h3>
                    <span dir={/^\d/.test(item.period) ? 'ltr' : 'rtl'}>{item.period}</span>
                  </div>
                  <p>
                    <strong>{item.place}.</strong> {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <Folio number={1} />
        </article>
        <article id="qualifications" className="resume-leaf cv-second" aria-labelledby="cv-qualifications">
          <header className="cv-running">
            <div>
              <p>
                {profile.name} · {profile.latinName}
              </p>
              <h2 id="cv-qualifications">المهارات والتأهيل</h2>
            </div>
            <a href={contactLink} dir="ltr">
              {profile.email}
            </a>
          </header>
          <section className="cv-section">
            <h2>المهارات التقنية ولغات البرمجة</h2>
            <SkillList />
          </section>
          <section className="cv-section">
            <h2>الدورات والتدريب</h2>
            <CourseList />
          </section>
          <section className="cv-section">
            <h2>اللغات</h2>
            <LanguageList />
          </section>
          <Folio number={2} />
        </article>
      </main>
    </div>
  );
}
