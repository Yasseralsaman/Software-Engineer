import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DeviceStudy } from '@/components/device-study';
import { Header, Footer } from '@/components/site-frame';
import { Icon } from '@/components/icon';
import { profile, projects } from '@/lib/portfolio';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? {
        title: project.title,
        description: project.summary,
        alternates: { canonical: `${profile.site}/projects/${slug}/` },
      }
    : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const current = projects.findIndex((project) => project.slug === slug);
  if (current < 0) notFound();
  const project = projects[current];
  const next = projects[(current + 1) % projects.length];
  return (
    <>
      <Header />
      <main id="main" className="case-page">
        <div className="wrap">
          <nav className="crumbs" aria-label="مسار الصفحة">
            <Link href="/#projects">الأعمال</Link>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </nav>
          <header className="case-head">
            <div>
              <p className="case-role">{project.role}</p>
              <h1>
                <bdi>{project.title}</bdi>
              </h1>
              <p>{project.subtitle}</p>
            </div>
            <div className="case-actions">
              <a className="btn-primary" href={project.repo}>
                الشيفرة على GitHub <Icon name="external" />
              </a>
              {project.live && (
                <a className="btn-text" href={project.live}>
                  الموقع المباشر <Icon name="external" width="16" />
                </a>
              )}
            </div>
          </header>
          <div className="case-grid">
            <aside className="case-meta">
              <h2>التقنيات</h2>
              <ul>
                {project.stack.map((tool) => (
                  <li key={tool} lang="en" dir="ltr">
                    {tool}
                  </li>
                ))}
              </ul>
              <h2>داخل المشروع</h2>
              <ul>
                {project.evidence.map((note) => (
                  <li key={note} className="evidence">
                    <Icon name="check" width="16" />
                    {note}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="case-story">
              <section>
                <h2>السؤال الذي بدأت منه</h2>
                <p className="case-question">{project.question}</p>
              </section>
              <section>
                <h2>قرار التنفيذ</h2>
                <p>{project.decision}</p>
              </section>
              <section>
                <h2>النتيجة</h2>
                <p>{project.result}</p>
              </section>
            </div>
          </div>
          {slug === 'serverplus' && <DeviceStudy />}
          <Link href={`/projects/${next.slug}/`} className="next-project">
            <span>المشروع التالي</span>
            <strong>
              <bdi>{next.title}</bdi>
            </strong>
            <Icon name="arrow" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
