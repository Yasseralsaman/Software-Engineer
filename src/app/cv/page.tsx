import type { Metadata } from 'next';
import { CourseList, LanguageList, SkillList } from '@/components/qualifications';
import { ResumeEducation, ResumeFolio, ResumeHeader, ResumeNav, ResumeProjects } from '@/components/resume-parts';
import { contactLink, profile, projects } from '@/lib/portfolio';
import './resume.css';

export const metadata: Metadata = { title: 'السيرة الذاتية' };

export default function Resume() {
  return (
    <div className="resume-surface">
      <ResumeNav edition="full" />
      <main className="resume-sheet">
        <article className="resume-leaf" aria-labelledby="cv-name">
          <ResumeHeader role="شبكات الحاسوب وتطوير البرمجيات · طالب تقنية معلومات" />
          <section className="cv-section">
            <h2>الملف المهني</h2>
            <p>
              أدرس تقنية المعلومات بجامعة صنعاء، مسار هندسة البرمجيات. يجمع عملي الدراسي بين إدارة الشبكات
              وتطوير البرمجيات. أبني واجهات عربية للويب والهاتف، وأوثّق إجراءات نشر البرمجيات والتحقق من ملفاتها.
            </p>
          </section>
          <ResumeProjects items={projects} title="المشاريع والتطبيق العملي" />
          <ResumeEducation />
          <ResumeFolio edition="full" page={1} />
        </article>
        <article id="qualifications" className="resume-leaf cv-second" aria-labelledby="cv-qualifications">
          <header className="cv-running">
            <div>
              <p>{profile.name} · {profile.latinName}</p>
              <h2 id="cv-qualifications">المهارات والتأهيل</h2>
            </div>
            <a href={contactLink} dir="ltr">{profile.email}</a>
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
          <ResumeFolio edition="full" page={2} />
        </article>
      </main>
    </div>
  );
}
