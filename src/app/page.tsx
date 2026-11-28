import Link from 'next/link';
import Image from 'next/image';
import { Header, Footer } from '@/components/site-frame';
import { WorkIndex } from '@/components/work-index';
import { Icon } from '@/components/icon';
import { contactLink, education, profile, projects, publicFile, skills } from '@/lib/portfolio';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-byline">
                <span className="byline-rule" /> طالب هندسة البرمجيات · جامعة صنعاء
              </p>
              <h1>{profile.name}</h1>
              <p className="hero-role">مطوّر ويب وتطبيقات هاتف.</p>
              <p className="hero-desc">
                أبني واجهات عربية تعمل على الحاسوب والهاتف. هنا أعرض شيفرتي، والقرارات التي اتّخذتها، وما
                تعلّمته من كل مشروع.
              </p>
              <div className="hero-actions">
                <Link href="/#projects" className="btn-primary">
                  استكشف أعمالي <Icon name="arrow" />
                </Link>
                <a href={contactLink} className="btn-text">
                  <Icon name="mail" width="18" /> راسلني
                </a>
              </div>
              <div className="hero-specialties">
                <span>أدواتي الأساسية</span>
                <p dir="ltr" lang="en">
                  Next.js <i /> TypeScript <i /> Flutter
                </p>
              </div>
            </div>
            <figure className="portrait-layout">
              <div className="portrait-print">
                <Image
                  src={publicFile('media/yasser.webp')}
                  width={1000}
                  height={1000}
                  preload
                  alt="صورة ياسر السمان"
                  className="hero-portrait"
                />
                <span aria-hidden="true" className="portrait-notch" />
              </div>
              <figcaption>
                <span lang="en" dir="ltr">
                  Yasser Al-Saman
                </span>
                <span>
                  <Icon name="pin" width="15" height="15" /> صنعاء، اليمن
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
        <WorkIndex items={projects} />
        <section id="about" className="about-section">
          <div className="wrap about-grid">
            <div className="about-copy">
              <h2>مساري التقني</h2>
              <p>
                أدرس كيف تتكامل الواجهة مع الخادم والبيانات. أستخدم الويب في مشاريعي المنشورة، وأطوّر مهاراتي
                في الهاتف باستخدام Flutter وDart.
              </p>
              <Link href="/cv/" className="inline-action">
                عرض السيرة الكاملة <Icon name="arrow" width="17" />
              </Link>
            </div>
            <div className="about-content">
              <div className="education-list">
                {education.map((item) => (
                  <article key={item.program}>
                    <p className="edu-date">{item.period}</p>
                    <div>
                      <h3>{item.program}</h3>
                      <p>{item.place}</p>
                      <small>{item.detail}</small>
                    </div>
                  </article>
                ))}
              </div>
              <details className="skill-details">
                <summary>التقنيات التي أستخدمها وأدرسها</summary>
                <dl>
                  {skills.map((item) => (
                    <div key={item.group}>
                      <dt>{item.group}</dt>
                      <dd dir="ltr">{item.tools.join(' · ')}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
