import type { Metadata } from 'next';
import ContactSection from '@/components/ContactSection';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Cuéntanos qué quieres automatizar o qué web necesitas. Te contestamos en 24 a 48 horas laborables para concertar un diagnóstico gratuito.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader image={{ src: '/img/fotos/oficina.jpg', alt: 'Oficina de GALEON' }}
        label="Contacto"
        title="Hablemos de tu proyecto"
        text="Cuéntanos qué te gustaría automatizar o qué web necesitas. La primera conversación es gratuita y sin compromiso."
      />
      <ContactSection standalone />
    </>
  );
}
