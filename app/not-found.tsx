import Link from 'next/link';
import PageHeader from '@/components/PageHeader';

export default function NotFound() {
  return (
    <PageHeader label="Error 404" title="Esta página no existe" text="Puede que el enlace esté roto o que la página se haya movido.">
      <Link href="/" className="btn btn--primary">
        Volver al inicio
      </Link>
    </PageHeader>
  );
}
