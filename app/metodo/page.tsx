import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Process from '@/components/Process';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Método',
  description: 'Trabajamos en cuatro fases claras, con plazos concretos y un único interlocutor desde el diagnóstico hasta el seguimiento.',
};

export default function Page() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/diagnostico.jpg', alt: 'Consultor revisando con dos clientes los procesos de su empresa' }} label="Método" title="Cómo trabajamos" text="Trabajamos en cuatro fases claras, con plazos concretos y un único interlocutor desde el diagnóstico hasta el seguimiento." />
      <Process />
      <PhotoBand />
    </>
  );
}
