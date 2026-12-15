import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import About from '@/components/About';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'Un equipo joven que une consultoría de inteligencia artificial, automatización y desarrollo web.',
};

export default function Page() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/oficina.jpg', alt: 'Oficina de GALEON' }} label="Nosotros" title="Quiénes somos" text="Un equipo joven que une consultoría de inteligencia artificial, automatización y desarrollo web." />
      <About />
      <PhotoBand />
    </>
  );
}
