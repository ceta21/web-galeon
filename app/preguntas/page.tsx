import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Faq from '@/components/Faq';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Respuestas a las dudas más habituales antes de empezar un proyecto con GALEON.',
};

export default function Page() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/diagnostico.jpg', alt: 'Reunión de diagnóstico con un cliente' }} label="Preguntas frecuentes" title="Preguntas frecuentes" text="Respuestas a las dudas más habituales antes de empezar un proyecto con GALEON." />
      <Faq />
      <PhotoBand />
    </>
  );
}
