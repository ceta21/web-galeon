import Link from 'next/link';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import Icon from './Icon';
import type { IconName } from '@/lib/content';

const pages: { href: string; icon: IconName; title: string; text: string }[] = [
  { href: '/metodo', icon: 'compass', title: 'Método', text: 'Las cuatro fases con las que llevamos cada proyecto, del diagnóstico al seguimiento.' },
  { href: '/nosotros', icon: 'chat', title: 'Nosotros', text: 'Quiénes somos, desde dónde trabajamos y cómo entendemos cada proyecto.' },
  { href: '/paquetes', icon: 'chart', title: 'Precios', text: 'Tarifas orientativas de cada servicio, condiciones de pago y garantía.' },
  { href: '/preguntas', icon: 'pen', title: 'Preguntas frecuentes', text: 'Precios, forma de pago, garantía y protección de datos: las dudas más habituales.' },
];

// Accesos a las páginas interiores desde la portada.
export default function Explore() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead label="Conoce GALEON" title="Todo lo que necesitas saber antes de empezar" />
        <div className="services">
          {pages.map((p, i) => (
            <Reveal key={p.href} delay={i * 80} className="service">
              <span className="service__icon">
                <Icon name={p.icon} size={34} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <Link href={p.href} className="service__link">
                Ver página <Icon name="arrow" size={15} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
