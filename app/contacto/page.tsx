import type { Metadata } from 'next';
import ContactSection from '@/components/ContactSection';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Cuéntanos qué quieres automatizar o qué web necesitas. Te respondemos con una propuesta concreta en menos de 24 horas.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/oficina.jpg', alt: 'Oficina de GALEON' }}
        label="Contacto"
        title="Hablemos de tu proyecto"
        text="Cuéntanos qué te gustaría automatizar o qué web necesitas y te responderemos con una propuesta concreta."
      />
      <ContactSection standalone />
    </>
  );
}
