import Link from 'next/link';
import Image from 'next/image';
import { hero } from '@/lib/content';
import Icon from './Icon';

// Portada con fotografía a todo ancho y el texto sobre un velo claro a la izquierda.
export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <Image
        src="/img/fotos/diagnostico.jpg"
        alt="Dos consultores revisan los procesos de una pequeña empresa junto a su propietario"
        fill
        priority
        sizes="100vw"
        className="hero__photo"
      />
      <div className="container hero__inner">
        <div className="hero__content">
          <h1>{hero.title}</h1>
          <p>
            {hero.lead} <strong>{hero.strong}</strong>
          </p>
          <div className="hero__actions">
            <Link href={hero.primaryCta.href} className="btn btn--primary">
              {hero.primaryCta.label}
              <Icon name="arrow" size={18} />
            </Link>
            <Link href={hero.secondaryCta.href} className="btn btn--outline">
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
      <div className="hero__strip">
        <ul className="container">
          {hero.strip.map((s) => (
            <li key={s}>
              <Icon name="check" size={16} />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
