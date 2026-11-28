import Link from 'next/link';
import { contactLink, cvFile, otherProfiles, profile } from '@/lib/portfolio';
import { Icon } from './icon';

export function Header() {
  return (
    <>
      <a className="skip-link" href="#main">
        تخطَّ إلى المحتوى
      </a>
      <header className="site-header">
        <div className="wrap header-row">
          <Link href="/" className="wordmark" aria-label="ياسر السمان، الرئيسية">
            <svg viewBox="0 0 42 42" width="36" height="36" aria-hidden="true">
              <rect width="42" height="42" rx="10" fill="#3a3367" />
              <path d="m7 10 7 1 7.5 10 7-11h7l-12 17-2 6h-7l3.5-10Z" fill="#eee9ff" />
              <circle cx="32" cy="30" r="2.6" fill="#edb48e" />
            </svg>
            <span>{profile.name}</span>
          </Link>
          <nav aria-label="التنقّل الرئيسي" className="main-nav">
            <Link href="/#projects">الأعمال</Link>
            <Link href="/#about">المسار</Link>
            <Link href="/#skills">المهارات</Link>
            <Link href="/#contact">التواصل</Link>
          </nav>
          <a className="header-cv" href={cvFile} download>
            <Icon name="download" width="16" height="16" /> السيرة الذاتية <span lang="en">PDF</span>
          </a>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <h2>لنتحدّث.</h2>
            <p>لمناقشة مشروع أو فرصة تعاون، راسلني مباشرة.</p>
          </div>
          <div className="contact-address">
            <a href={contactLink}>
              <bdi>{profile.email}</bdi>
              <Icon name="external" />
            </a>
            <div className="footer-links">
              <a href={profile.github}>GitHub ↗</a>
              <a href={profile.whatsapp}>واتساب ↗</a>
              <a href={profile.telegram}>تلغرام ↗</a>
            </div>
            <details className="other-profiles">
              <summary>حسابات أخرى</summary>
              <div className="footer-links">
                {otherProfiles.map((item) => (
                  <a key={item.url} href={item.url}>
                    {item.name}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </div>
        <div className="colophon">
          <span>{profile.name} · صنعاء</span>
          <span dir="ltr" lang="en">
            Next.js / React / TypeScript
          </span>
        </div>
      </div>
    </footer>
  );
}
