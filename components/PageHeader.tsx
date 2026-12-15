import type { ReactNode } from 'react';

// Cabecera de las páginas interiores (contacto, textos legales, 404).
export default function PageHeader({
  label,
  title,
  text,
  children,
}: {
  label: string;
  title: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-header">
      <div className="container">
        <span className="label">{label}</span>
        <h1>{title}</h1>
        <span className="rule" aria-hidden="true" />
        {text && <p>{text}</p>}
        {children}
      </div>
    </section>
  );
}
