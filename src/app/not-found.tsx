import Link from 'next/link';
import { Header } from '@/components/site-frame';
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap missing-page">
        <p dir="ltr">404</p>
        <h1>الصفحة غير موجودة.</h1>
        <Link className="btn-primary" href="/">
          العودة إلى ملف ياسر
        </Link>
      </main>
    </>
  );
}
