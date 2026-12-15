import { conditions } from '@/lib/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import Icon from './Icon';

// Condiciones de contratación: presupuesto, pago, garantía y descuentos.
export default function Conditions() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead label="Condiciones" title="Cómo contratamos" />
        <ul className="values">
          {conditions.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 60} className="values__item">
              <span className="about__check">
                <Icon name="check" size={16} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
