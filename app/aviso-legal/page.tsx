import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/content';

export const metadata: Metadata = { title: 'Aviso legal' };

// Plantilla orientativa: revisadla con un asesor y completad los datos de site.legal en lib/content.ts.
export default function AvisoLegal() {
  const { legal } = site;
  return (
    <LegalPage title="Aviso legal" updated="diciembre de 2026">
      <h2>1. Titular del sitio web</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico
        (LSSI-CE), se informa de que este sitio web es titularidad de:
      </p>
      <ul>
        <li>Titular: {legal.company}</li>
        <li>NIF/CIF: {legal.taxId}</li>
        <li>Domicilio: {legal.address}</li>
        <li>Correo electrónico: {site.email}</li>
        <li>{legal.registry}</li>
      </ul>

      <h2>2. Objeto</h2>
      <p>
        Este sitio web presenta los servicios de consultoría de inteligencia artificial, automatización de procesos y
        desarrollo web de GALEON y ofrece medios para contactar con nosotros.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso a esta web es gratuito e implica la aceptación de este aviso legal. La persona usuaria se compromete a
        hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o contrarias a la buena fe.
      </p>

      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, diseños, logotipos y demás contenidos de esta web son titularidad de {legal.company} o se usan con
        autorización de sus titulares. Queda prohibida su reproducción, distribución o transformación sin autorización
        expresa.
      </p>

      <h2>5. Responsabilidad</h2>
      <p>
        Trabajamos para que la información de esta web sea correcta y esté actualizada, pero no garantizamos la ausencia
        de errores ni la disponibilidad continua del sitio. Las respuestas del asistente virtual se generan de forma
        automática, tienen carácter orientativo y no constituyen una oferta ni un asesoramiento vinculante.
      </p>

      <h2>6. Legislación aplicable</h2>
      <p>Este aviso legal se rige por la legislación española.</p>
    </LegalPage>
  );
}
