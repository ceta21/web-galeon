import { process } from '@/lib/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';

// Método de trabajo en cuatro pasos numerados.
export default function Process() {
  return (
    <section className="section" id="metodo">
      <div className="container">
        <SectionHead
          label="Método"
          title="Cómo trabajamos"
          text="Sin sorpresas: antes de empezar sabes qué vas a recibir y cuánto cuesta."
        />
        <ol className="steps">
          {process.map((p, i) => (
            <Reveal as="li" key={p.number} delay={i * 100} className="step">
              <span className="step__num">{p.number}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="step__time">{p.duration}</p>
              <ul className="step__list">
                {p.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
