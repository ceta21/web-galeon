import Link from 'next/link';
import Image from 'next/image';
import { nav, site } from '@/lib/content';
import Icon from './Icon';

export default function Footer() {
  const socials = [
    { label: 'LinkedIn', href: site.social.linkedin },
    { label: 'Instagram', href: site.social.instagram },
  ].filter((s) => s.href);

  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__brand">
          <Link href="/" className="brand">
            <Image src="/img/galeon-simbolo-color.svg" alt="" width={34} height={35} unoptimized />
            <span>GALEON</span>
          </Link>
          <p>{site.slogan}</p>
          <p className="footer__meta">{site.location}</p>
        </div>
        <div className="footer__col">
          <strong>Contacto</strong>
          <a href={`mailto:${site.email}`}>
            <Icon name="mail" size={16} /> {site.email}
          </a>
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>}
          <span className="footer__meta">{site.hours}</span>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
        <nav className="footer__col" aria-label="Secciones">
          <strong>Secciones</strong>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <p>© {new Date().getFullYear()} GALEON</p>
          <nav aria-label="Información legal">
            <Link href="/aviso-legal">Aviso legal</Link>
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/cookies">Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
