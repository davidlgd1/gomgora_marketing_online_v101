export interface NavLink {
  readonly label: string;
  readonly href: string;
}

const method = { label: 'Método', href: '/metodo/' };
const about = { label: 'Nosotros', href: '/gomgora/' };
const contact = { label: 'Contacto', href: '/contacto/' };
const blog = { label: 'Blog', href: '/blog/' };

export const navigation = {
  services: {
    label: 'Servicios',
    compare: { label: 'Comparar servicios', href: '/soluciones/' },
    demos: { label: 'Probar demos', href: '/#servicios' },
  },
  primary: [method, about, blog, contact],
  agency: [about, method, blog, { label: 'Recursos', href: '/recursos/' }, contact],
  legal: [
    { key: 'notice', label: 'Aviso legal', href: '/aviso-legal/' },
    { key: 'privacy', label: 'Política de privacidad', href: '/politica-privacidad/' },
    { key: 'cookies', label: 'Política de cookies', href: '/politica-cookies/' },
  ],
  cta: { label: 'Pedir presupuesto', href: contact.href },
} as const satisfies {
  services: { label: string; compare: NavLink; demos: NavLink };
  primary: readonly NavLink[];
  agency: readonly NavLink[];
  legal: readonly (NavLink & { key: string })[];
  cta: NavLink;
};
