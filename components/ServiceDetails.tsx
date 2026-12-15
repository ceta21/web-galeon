import Link from 'next/link';
import { services } from '@/lib/content';
import Reveal from './Reveal';
import Icon from './Icon';

// Detalle de cada servicio en la página /servicios, en filas alternas.
export default function ServiceDetails() {
  return (
    <>
      {services.map((s, i) => (
        <section key={s.title} className={`section ${i % 2 ? 'section--gray' : ''}`} id={`servicio-${i + 1}`}>
          <div className="container detail">
            <Reveal className="detail__intro">
              <span className="service__icon">
                <Icon name={s.icon} size={38} />
              </span>
              <span className="label">{s.area}</span>
              <h2>{s.title}</h2>
              <span className="rule" aria-hidden="true" />
              <p>{s.description}</p>
              <p className="service__price">{s.price} <small>(sin IVA)</small></p>
              <p className="detail__for">
                <strong>Para quién es:</strong> {s.forWho}
              </p>
              <Link href="/contacto" className="btn btn--primary">
                Solicitar información
              </Link>
            </Reveal>
            <Reveal delay={120} className="detail__box">
              <h3>Qué incluye</h3>
              <ul className="detail__list">
                {s.includes.map((it) => (
                  <li key={it}>
                    <Icon name="check" size={16} />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="detail__example">
                <span>Ejemplo</span>
                <p>{s.example}</p>
              </div>
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
