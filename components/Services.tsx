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
          title="Servicios en los que aportamos valor"
          text="Consultoría de inteligencia artificial, automatización y desarrollo web para que tu empresa funcione mejor con menos trabajo manual."
        />
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="service">
              <span className="service__icon">
                <Icon name={s.icon} size={34} />
              </span>
              <span className="service__area">{s.area}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <Link href="/#contacto" className="service__link">
                Solicitar información <Icon name="arrow" size={15} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
