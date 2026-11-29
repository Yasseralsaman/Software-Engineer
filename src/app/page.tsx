import Link from 'next/link';
import Image from 'next/image';
import { Header, Footer } from '@/components/site-frame';
import { WorkIndex } from '@/components/work-index';
import { Icon } from '@/components/icon';
import { education, profile, projects, publicFile } from '@/lib/portfolio';
import { CourseList, LanguageList, SkillList } from '@/components/qualifications';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-byline">
                <span className="byline-rule" /> طالب تقنية المعلومات · جامعة صنعاء
              </p>
              <h1>{profile.name}</h1>
              <p className="hero-role">شبكات الحاسوب وتطوير البرمجيات.</p>
              <p className="hero-desc">
                كان مشروع تخرّجي في الدبلوم نظامًا لإدارة الشبكات. وأطوّر واجهات عربية للويب وتطبيقات للهاتف؛
                أحب فهم الرحلة كاملة، من الجهاز الذي يرسل الطلب إلى الشاشة التي تعرض النتيجة.
              </p>
              <div className="hero-actions">
                <Link href="/#projects" className="btn-primary">
                  استكشف أعمالي <Icon name="arrow" />
                </Link>
                <Link href="/projects/network-management/" className="btn-text">
                  مشروع الشبكات <Icon name="arrow" width="18" />
                </Link>
              </div>
              <div className="hero-specialties">
                <span>من دراستي ومشاريعي</span>
                <p dir="ltr" lang="en">
                  Networking <i /> Next.js <i /> Flutter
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
                بدأ اهتمامي بالشبكات خلال الدبلوم. واليوم أدرس تقنية المعلومات في مسار هندسة البرمجيات، وأطبق ما
                أتعلمه في واجهات الويب وتطبيقات الهاتف باستخدام Flutter وDart.
              </p>
              <Link href="/cv/" className="inline-action">
                السيرة الكاملة ونسخ التقديم <Icon name="arrow" width="17" />
              </Link>
            </div>
            <div className="about-content">
              <div className="education-list">
                {education.map((item) => (
                  <article key={item.program}>
                    <p className="edu-date">
                      <bdi dir={/^\d/.test(item.period) ? 'ltr' : 'rtl'}>{item.period}</bdi>
                    </p>
                    <div>
                      <h3>{item.program}</h3>
                      <p>{item.place}</p>
                      <small>{item.detail}</small>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="skills" aria-labelledby="skills-title" className="qualifications">
          <div className="wrap">
            <div className="qual-block">
              <header>
                <h2 id="skills-title">المهارات ولغات البرمجة</h2>
                <p>التقنيات التي أستخدمها في مشاريعي أو درستها ضمن مساري في هندسة البرمجيات.</p>
              </header>
              <SkillList />
            </div>
            <div id="certificates" className="qual-block">
              <header>
                <h2>الدورات والتدريب</h2>
              </header>
              <CourseList />
            </div>
            <div className="qual-block">
              <header>
                <h2>اللغات</h2>
              </header>
              <LanguageList />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
