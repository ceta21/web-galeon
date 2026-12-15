import Link from 'next/link';
import { services } from '@/lib/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import Icon from './Icon';

// Servicios en tarjetas con icono de línea.
export default function Services() {
  return (
    <section className="section" id="servicios">
      <div className="container">
        <SectionHead
          label="Qué hacemos"
          title="Qué podemos hacer por tu negocio"
          text="Desde una web profesional hasta automatizaciones con IA. Cada servicio se contrata por separado y con precio orientativo desde el principio."
        />
        <div className="services services--3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="service">
              <span className="service__icon">
                <Icon name={s.icon} size={34} />
              </span>
              <span className="service__area">{s.area}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <p className="service__price">{s.price}</p>
              <Link href="/contacto" className="service__link">
                Solicitar información <Icon name="arrow" size={15} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
