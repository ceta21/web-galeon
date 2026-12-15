import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';

const routes = ['', '/servicios', '/metodo', '/nosotros', '/paquetes', '/preguntas', '/contacto', '/aviso-legal', '/privacidad', '/cookies'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${siteUrl}${r}`,
    changeFrequency: 'monthly',
    priority: r === '' ? 1 : ['/aviso-legal', '/privacidad', '/cookies'].includes(r) ? 0.2 : 0.8,
  }));
}
