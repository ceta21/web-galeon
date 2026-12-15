import Link from 'next/link';
import { prices } from '@/lib/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';

// Tarifas orientativas por servicio (sin IVA).
export default function Prices() {
  return (
    <section className="section" id="tarifas">
      <div className="container">
        <SectionHead
          label="Tarifas"
          title="Precios orientativos"
          text="Precios de lanzamiento sin IVA. Tras el diagnóstico gratuito te enviamos un presupuesto cerrado por escrito."
        />
        <div className="prices">
          {prices.map((g, i) => (
            <Reveal key={g.group} delay={i * 80} className="prices__group">
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it.name}>
                    <div>
                      <strong>{it.name}</strong>
                      {it.note && <span>{it.note}</span>}
                    </div>
                    <em>{it.price}</em>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="prices__note">
          Precios de lanzamiento sin IVA. Tras el diagnóstico gratuito te enviamos un presupuesto cerrado por escrito.
        </p>
        <p className="prices__cta">
          <Link href="/contacto" className="btn btn--primary">
            Pedir presupuesto cerrado
          </Link>
        </p>
      </div>
    </section>
  );
}
