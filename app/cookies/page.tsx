import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Política de cookies' };

// Si en el futuro se añade analítica (Google Analytics, píxeles, etc.), habrá que actualizar este texto
// y mostrar un aviso de consentimiento antes de cargarla.
export default function Cookies() {
  return (
    <LegalPage title="Política de cookies" updated="diciembre de 2026">
      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que algunas webs guardan en tu navegador para recordar información sobre tu
        visita.
      </p>

      <h2>2. Cookies que utiliza esta web</h2>
      <p>
        Esta web no utiliza cookies propias ni de terceros con fines analíticos, publicitarios o de seguimiento. Por eso no
        te mostramos un aviso de consentimiento.
      </p>

      <h2>3. Cómo gestionar las cookies</h2>
      <p>
        Puedes consultar y eliminar las cookies que guardan otras webs desde la configuración de tu navegador. Si en el
        futuro incorporamos cookies que requieran tu consentimiento, actualizaremos esta política y te lo pediremos antes
        de utilizarlas.
      </p>
    </LegalPage>
  );
}
