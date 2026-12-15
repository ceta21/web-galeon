import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Prices from '@/components/Prices';
import Packages from '@/components/Packages';
import Conditions from '@/components/Conditions';
import PhotoBand from '@/components/PhotoBand';

export const metadata: Metadata = {
  title: 'Precios',
  description: 'Precios orientativos de GALEON: webs desde 449 €, automatizaciones desde 449 €, asistentes de IA desde 749 € y mantenimiento desde 35 €/mes. Sin IVA.',
};

export default function Page() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/clinica.jpg', alt: 'Recepcionista de una clínica atendiendo a un cliente desde el móvil' }} label="Precios" title="Precios claros desde el principio" text="Tarifas orientativas de cada servicio y las condiciones con las que trabajamos. El precio final te lo damos cerrado y por escrito." />
      <Prices />
      <Packages />
      <Conditions />
      <PhotoBand />
    </>
  );
}
