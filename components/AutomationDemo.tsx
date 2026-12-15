'use client';

import { useEffect, useRef, useState } from 'react';
import { demoFlow } from '@/lib/content';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import Icon from './Icon';

// Simula en bucle una automatización real: el usuario ve cómo un lead se procesa solo.
export default function AutomationDemo() {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(
      () => setStep((s) => (s >= demoFlow.length ? -1 : s + 1)),
      step >= demoFlow.length ? 2600 : step === -1 ? 500 : 1100,
    );
    return () => clearTimeout(t);
  }, [running, step]);

  const done = step >= demoFlow.length;
  const fill = Math.max(0, Math.min(step, demoFlow.length - 1)) / (demoFlow.length - 1);

  return (
    <section className="section section--gray" id="demo">
      <div className="container demo">
        <div className="demo__text">
          <SectionHead
            align="left"
            label="Ejemplo práctico"
            title="Así funciona una automatización"
            text="Una solicitud llega por tu web, la IA la interpreta, la registra en tu CRM y responde al cliente en segundos, sin intervención manual."
          />
          <Reveal className="demo__stats">
            <div>
              <strong>Desde 449 €</strong>
              <span>Automatización sencilla, sin IVA</span>
            </div>
            <div>
              <strong>Tú decides</strong>
              <span>Qué pasos revisa una persona</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="demo__panel">
          <div className="demo__window" ref={ref}>
            <div className="demo__bar">
              <span />
              <span />
              <span />
              <em>Flujo de solicitudes</em>
              <b className={done ? 'is-done' : ''}>{done ? 'Completado' : step >= 0 ? 'Ejecutando…' : 'En espera'}</b>
            </div>
            <ol className="flow" style={{ ['--fill' as string]: fill }}>
              {demoFlow.map((f, i) => (
                <li key={f.title} className={`flow__step ${i < step || done ? 'is-done' : ''} ${i === step && !done ? 'is-active' : ''}`}>
                  <span className="flow__dot">{i < step || done ? <Icon name="check" size={14} /> : i + 1}</span>
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.detail}</p>
                  </div>
                  <time>{f.time}</time>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
