import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import About from '@/components/About';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'GALEON es una consultora de inteligencia artificial de Sevilla fundada por Alejandro Gómez y Gabriel Vigo.',
};

export default function Page() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/oficina.jpg', alt: 'Oficina de GALEON' }} label="Nosotros" title="Quiénes somos" text="Una consultora de Sevilla que acerca la inteligencia artificial a pymes, autónomos y negocios locales." />
      <About />
      <PhotoBand />
    </>
  );
}
