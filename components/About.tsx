import { about, team, tools, useCases } from '@/lib/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import Icon from './Icon';

export default function About() {
  return (
    <section className="section section--gray" id="nosotros">
      <div className="container">
        <div className="about">
          <div className="about__text">
            <SectionHead align="left" label="El equipo" title={about.title} text={about.text} />
            <p className="about__logo">{about.logo}</p>
          </div>
          <ul className="team">
            {team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 80} className="team__card">
                <span className="team__avatar" aria-hidden="true">
                  {m.initials}
                </span>
                <div>
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
                  {m.linkedin && (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <ul className="values">
          {about.points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 60} className="values__item">
              <span className="about__check">
                <Icon name="check" size={16} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </Reveal>
          ))}
        </ul>

        <div className="tools">
          <h3 className="usecases__title">Herramientas con las que trabajamos</h3>
          <ul>
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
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
