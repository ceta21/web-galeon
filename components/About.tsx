import Image from 'next/image';
import { about, useCases } from '@/lib/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import Icon from './Icon';

export default function About() {
  return (
    <section className="section section--gray" id="nosotros">
      <div className="container">
        <div className="about">
          <Reveal className="about__photo">
            <Image
              src="/img/fotos/desarrollo.jpg"
              alt="Desarrollador trabajando en una automatización"
              width={1536}
              height={864}
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </Reveal>
          <div className="about__text">
            <SectionHead align="left" label="El equipo" title={about.title} text={about.text} />
            <ul className="about__points">
              {about.points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 80}>
                  <span className="about__check">
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="usecases" id="casos-de-uso">
          <h3 className="usecases__title">Qué puedes automatizar</h3>
          <div className="usecases__grid">
            {useCases.map((u, i) => (
              <Reveal key={u.title} delay={i * 70} className="usecase">
                <Icon name={u.icon} size={26} />
                <div>
                  <h4>{u.title}</h4>
                  <p>{u.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
