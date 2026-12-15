import type { ReactNode } from 'react';
import Image from 'next/image';

// Cabecera de las páginas interiores. Con `image`, la foto ocupa todo el fondo y el texto va sobre un velo claro.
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
      {image && <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="page-header__photo" />}
      <div className="container page-header__inner">
        <div className="page-header__text">
          <span className="label">{label}</span>
          <h1>{title}</h1>
          <span className="rule" aria-hidden="true" />
          {text && <p>{text}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
