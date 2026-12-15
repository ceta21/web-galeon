import type { ReactNode } from 'react';
import PageHeader from './PageHeader';

// Plantilla de las páginas legales: cabecera y texto en una columna de lectura cómoda.
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHeader label="Información legal" title={title} text={`Última actualización: ${updated}`} />
      <section className="section legal">
        <div className="container container--narrow">{children}</div>
      </section>
    </>
  );
}
