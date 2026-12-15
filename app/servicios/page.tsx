import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Services from '@/components/Services';
import AutomationDemo from '@/components/AutomationDemo';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Consultoría, automatización con IA, asistentes virtuales y desarrollo web: todo lo que tu empresa necesita, con un único equipo.',
};

export default function Page() {
  return (
    <>
      <PageHeader label="Servicios" title="Qué hacemos por tu empresa" text="Consultoría, automatización con IA, asistentes virtuales y desarrollo web: todo lo que tu empresa necesita, con un único equipo." />
      <Services />
      <AutomationDemo />
      <PhotoBand />
    </>
  );
}
