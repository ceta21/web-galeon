import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ServiceDetails from '@/components/ServiceDetails';
import AutomationDemo from '@/components/AutomationDemo';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Consultoría, automatización con IA, asistentes virtuales y desarrollo web: todo lo que tu empresa necesita, con un único equipo.',
};

export default function Page() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/desarrollo.jpg', alt: 'Desarrollador programando una automatización' }} label="Servicios" title="Qué hacemos por tu empresa" text="Consultoría, automatización con IA, asistentes virtuales y desarrollo web: todo lo que tu empresa necesita, con un único equipo." />
      <ServiceDetails />
      <AutomationDemo />
      <PhotoBand />
    </>
  );
}
