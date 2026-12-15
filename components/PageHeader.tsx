import type { ReactNode } from 'react';
import Image from 'next/image';

// Cabecera de las páginas interiores. Con `image`, el texto va a la izquierda y la foto a la derecha.
export default function PageHeader({
  label,
  title,
  text,
  image,
  children,
}: {
  label: string;
  title: string;
  text?: string;
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className={`page-header${image ? ' page-header--photo' : ''}`}>
      <div className="container page-header__inner">
        <div className="page-header__text">
          <span className="label">{label}</span>
          <h1>{title}</h1>
          <span className="rule" aria-hidden="true" />
          {text && <p>{text}</p>}
          {children}
        </div>
        {image && (
          <div className="page-header__photo">
            <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 900px) 100vw, 520px" />
          </div>
        )}
      </div>
    </section>
  );
}
