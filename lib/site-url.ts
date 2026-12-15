// URL pública de la web. En Vercel se toma del dominio de producción;
// cuando tengáis dominio propio, definid NEXT_PUBLIC_SITE_URL (p. ej. https://galeon.es).
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');
