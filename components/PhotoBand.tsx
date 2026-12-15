import Link from 'next/link';
import Image from 'next/image';
import { quote } from '@/lib/content';
import Reveal from './Reveal';
import Icon from './Icon';

// Franja a todo ancho con fotografía, la frase de la casa y una llamada a la acción.
export default function PhotoBand() {
  return (
    <section className="band">
      <Image src="/img/fotos/equipo.jpg" alt="" fill sizes="100vw" className="band__photo" aria-hidden="true" />
      <div className="container band__inner">
        <Reveal as="blockquote" className="band__quote">
          <p>{quote}</p>
        </Reveal>
        <Reveal className="band__cta" delay={120}>
          <p>Te ayudamos a identificar qué procesos de tu empresa merece la pena automatizar.</p>
          <Link href="/#contacto" className="btn btn--primary">
            Solicitar diagnóstico <Icon name="arrow" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
