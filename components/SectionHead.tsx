import Reveal from './Reveal';

// Cabecera de sección: etiqueta pequeña, titular y una línea de acento.
export default function SectionHead({
  label,
  title,
  text,
  align = 'center',
  light = false,
}: {
  label: string;
  title: string;
  text?: string;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  return (
    <Reveal className={`section-head section-head--${align} ${light ? 'section-head--light' : ''}`}>
      <span className="label">{label}</span>
      <h2>{title}</h2>
      <span className="rule" aria-hidden="true" />
      {text && <p>{text}</p>}
    </Reveal>
  );
}
