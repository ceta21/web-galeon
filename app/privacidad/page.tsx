import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/content';

export const metadata: Metadata = { title: 'Política de privacidad' };

// Plantilla orientativa: revisadla con un asesor y completad los datos de site.legal en lib/content.ts.
export default function Privacidad() {
  const { legal } = site;
  return (
    <LegalPage title="Política de privacidad" updated="diciembre de 2026">
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: {legal.company}</li>
        <li>NIF/CIF: {legal.taxId}</li>
        <li>Domicilio: {legal.address}</li>
        <li>Correo electrónico: {site.email}</li>
      </ul>

      <h2>2. Qué datos tratamos y para qué</h2>
      <ul>
        <li>
          <strong>Formulario de contacto:</strong> nombre, correo electrónico y el mensaje que nos envías, para responder a
          tu consulta y, si lo solicitas, prepararte una propuesta.
        </li>
        <li>
          <strong>Asistente virtual (Nova):</strong> los mensajes que escribes en el chat, para generar la respuesta en ese
          momento. Te recomendamos no incluir datos personales en el chat.
        </li>
      </ul>

      <h2>3. Legitimación</h2>
      <p>
        Tratamos tus datos con tu consentimiento al enviarnos el formulario o escribir en el chat y, en su caso, para
        aplicar medidas precontractuales a petición tuya (artículo 6.1.a y 6.1.b del Reglamento General de Protección de
        Datos).
      </p>

      <h2>4. Conservación</h2>
      <p>
        Conservamos los datos del formulario mientras sea necesario para atender tu solicitud y, después, durante los
        plazos legalmente exigibles. Esta web no guarda el historial del chat.
      </p>

      <h2>5. Destinatarios y proveedores</h2>
      <p>
        No cedemos tus datos a terceros salvo obligación legal. Para prestar el servicio utilizamos proveedores que actúan
        como encargados del tratamiento:
      </p>
      <ul>
        <li>Vercel Inc., alojamiento de la web.</li>
        <li>Resend, envío por correo electrónico de los mensajes del formulario.</li>
        <li>Groq Inc., procesamiento de los mensajes del asistente virtual.</li>
      </ul>
      <p>
        Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, con las garantías adecuadas previstas en
        el Reglamento General de Protección de Datos.
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y
        portabilidad escribiendo a {site.email}. Si consideras que no hemos atendido correctamente tu solicitud, puedes
        presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).
      </p>
    </LegalPage>
  );
}
