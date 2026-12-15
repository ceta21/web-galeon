import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Packages from '@/components/Packages';
import PackageCompare from '@/components/PackageCompare';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Paquetes',
  description: 'Elige el punto de partida que mejor encaja con tu empresa. Cada propuesta se ajusta tras el diagnóstico gratuito.',
};

export default function Page() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/clinica.jpg', alt: 'Recepcionista de una clínica atendiendo a un cliente desde el móvil' }} label="Paquetes" title="Paquetes y precios" text="Elige el punto de partida que mejor encaja con tu empresa. Cada propuesta se ajusta tras el diagnóstico gratuito." />
      <Packages />
      <PackageCompare />
      <PhotoBand />
    </>
  );
}
