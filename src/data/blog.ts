import type { CollectionEntry } from 'astro:content';
import type { ServiceKey } from './services';

export const topics = ['SEO', 'Marketing', 'Aplicaciones', 'Publicidad', 'Contenidos'] as const;
export const artwork = ['mapa', 'impulso', 'escala', 'pulso', 'escena', 'consultas', 'canales', 'presupuestos'] as const;
export const sections = {
  impulso: 'Diseño web',
  escala: 'Tiendas online',
  pulso: 'Redes sociales',
  territorio: 'SEO local',
  escena: 'Vídeos UGC',
} satisfies Record<ServiceKey, string>;

export type Post = CollectionEntry<'blog'>;
// Los borradores solo se pueden consultar en el servidor local de desarrollo.
export const availablePost = (post: Post) => import.meta.env.DEV || post.data.published;
export const postUrl = (post: Post) => `/blog/${post.id}/`;
export const section = ({ data }: Post) => data.service ? sections[data.service] : data.topics[0];
export const readingTime = (post: Post) => Math.max(1, Math.ceil((post.body ?? '').trim().split(/\s+/).length / 200));
