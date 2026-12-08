import './globals.css';
import Link from 'next/link';
export const metadata = {
  title: { default: 'Muhammad Muneeb — Portfolio of concepts and demos', template: '%s · Muhammad Muneeb' },
  description: 'Freelance data analysis, BI, web, automation and engineering portfolio. Every project is a labelled concept or simulated demo.',
};
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Root({ children }) {
  const name = process.env.NEXT_PUBLIC_OWNER_NAME || 'Muhammad Muneeb';
  return (
    <html lang="en"><body>
      <header className="top"><div className="wrap">
        <Link href="/" className="logo">{name.split(' ')[0]}<b>.</b>{name.split(' ').slice(1).join(' ')}</Link>
        <nav><Link href="/projects">Projects</Link><Link href="/about">Skills &amp; services</Link><Link href="/admin">Admin</Link></nav>
      </div></header>
      <main className="wrap">{children}</main>
      <footer><div className="wrap">© {name}. Portfolio pieces are concepts and simulated demonstrations built with sample data. They are not client work and show no real clients, testimonials or commercial results.</div></footer>
    </body></html>
  );
}
