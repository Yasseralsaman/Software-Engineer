import Image from 'next/image';
import Link from 'next/link';
import { contactLink, education, profile, publicFile, type Project } from '@/lib/portfolio';
import editions from '@/lib/resume-editions.json';
import { Icon } from './icon';

export type Edition = keyof typeof editions;

export function ResumeNav({ edition }: { edition: Edition }) {
  return (
    <nav className="resume-nav" aria-label="نسخ السيرة الذاتية">
      <Link href="/">موقع الأعمال</Link>
      {Object.entries(editions).map(([key, item]) => (
        <Link key={key} href={item.route} aria-current={key === edition ? 'page' : undefined}>
          {item.label}
        </Link>
      ))}
      {edition === 'full' && <a href="#qualifications">المهارات والدورات</a>}
      <a className="resume-download" href={publicFile(`downloads/${editions[edition].filename}`)} download>
        <Icon name="download" width="16" height="16" /> تنزيل هذه النسخة PDF
      </a>
    </nav>
  );
}

export function ResumeHeader({ role, compact = false }: { role: string; compact?: boolean }) {
  return (
    <>
      <header className="cv-mast">
        <div>
          <p className="cv-latin" lang="en" dir="ltr">{profile.latinName}</p>
          <h1 id="cv-name">{profile.name}</h1>
          <p className="cv-role">{role}</p>
          <p className="cv-city">صنعاء، اليمن</p>
        </div>
        <Image src={publicFile('media/yasser.webp')} width={170} height={170} loading="eager"
          alt="ياسر السمان" className="cv-photo" />
      </header>
      <address className="cv-contacts">
        <a href={contactLink}><bdi>{profile.email}</bdi></a>
        <a href={profile.portfolioUrl} className="cv-portfolio">
          أعمالي: <bdi>{new URL(profile.portfolioUrl).host}</bdi>
        </a>
        <a href={profile.github}><bdi>github.com/Yasseralsaman</bdi></a>
        <a href={profile.whatsapp}>واتساب <bdi>+967 784 888 066</bdi></a>
        {!compact && <a href={profile.telegram}>تلغرام</a>}
      </address>
    </>
  );
}

export function ResumeProjects({ items, title }: { items: Project[]; title: string }) {
  return (
    <section className="cv-section">
      <h2>{title}</h2>
      <div className="cv-projects">
        {items.map((project) => (
          <div className="cv-project" key={project.slug}>
            <h3>
              <a href={project.repo ?? `${profile.portfolioUrl}/projects/${project.slug}/`}>
                <bdi>{project.title}</bdi>
              </a>{' '}
              <span>· {project.role}</span>
            </h3>
            <p>{project.cvSummary}</p>
            {project.stack.length > 0 && (
              <p className="cv-stack" dir="ltr" lang="en">{project.stack.join('  /  ')}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ResumeEducation() {
  return (
    <section className="cv-section">
      <h2>التعليم</h2>
      <div className="cv-schools">
        {education.map((item) => (
          <div key={item.program}>
            <div className="cv-school-line">
              <h3>{item.program}</h3>
              <span dir={/^\d/.test(item.period) ? 'ltr' : 'rtl'}>{item.period}</span>
            </div>
            <p><strong>{item.place}.</strong> {item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ResumeFolio({ edition, page }: { edition: Edition; page: number }) {
  return (
    <footer className="cv-folio">
      <span>{profile.name} · {editions[edition].label}</span>
      <span dir="ltr">{page} / {editions[edition].pages}</span>
    </footer>
  );
}
