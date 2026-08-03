export interface NavChild {
  readonly label: string;
  readonly descriptor: string;
  readonly href: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavChild[];
}

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const navigation: {
  readonly primary: readonly NavItem[];
  readonly secondary: readonly NavLink[];
  readonly legal: readonly NavLink[];
  readonly cta: NavLink;
} = {
  primary: [
    {
      label: 'Soluciones',
      href: '/soluciones/',
      children: [
        {
          label: 'Gomgora Impulso',
          descriptor: 'Lanzamiento digital',
          href: '/soluciones/impulso-lanzamiento-digital/',
        },
        {
          label: 'Gomgora Escala',
          descriptor: 'Tiendas online',
          href: '/soluciones/escala-tiendas-online/',
        },
        {
          label: 'Gomgora Pulso',
          descriptor: 'Redes sociales y contenidos',
          href: '/soluciones/pulso-redes-sociales/',
        },
        {
          label: 'Gomgora Territorio',
          descriptor: 'SEO local y reputación',
          href: '/soluciones/territorio-seo-local/',
        },
        {
          label: 'Gomgora Escena',
          descriptor: 'Vídeos UGC y campañas',
          href: '/soluciones/escena-videos-ugc/',
        },
        { label: 'Ver todas las soluciones', descriptor: 'Comparativa completa', href: '/soluciones/' },
      ],
    },
    { label: 'Método', href: '/metodo/' },
  ],
  secondary: [
    { label: 'Gomgora', href: '/gomgora/' },
    { label: 'Recursos', href: '/recursos/' },
    { label: 'Contacto', href: '/contacto/' },
  ],
  legal: [
    { label: 'Aviso legal', href: '/aviso-legal/' },
    { label: 'Política de privacidad', href: '/politica-privacidad/' },
    { label: 'Política de cookies', href: '/politica-cookies/' },
  ],
  cta: {
    label: 'Presupuesto Gratis',
    href: '/contacto/',
  },
};
