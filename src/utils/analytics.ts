const preferenceKey = 'gomgora:analytics:v1';
const duration = 180 * 86400;
const services = new Set(['impulso', 'escala', 'pulso', 'territorio', 'escena']);
const campaigns = [
  { name: 'presentacion_gomgora', medium: 'organic_social', pieces: ['inicio', ...services] },
  { name: 'taller_2027', medium: 'social', pieces: ['g01_a', 'g02_a'] },
  { name: 'perfil_gomgora', medium: 'social', pieces: ['presentacion'] },
];

function preference() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || 'null');
    if (saved?.until > Date.now() && ['yes', 'no'].includes(saved.value)) return saved.value as string;
  } catch { /* No medir si el almacenamiento está bloqueado. */ }
  return '';
}

function pageDetails() {
  const clean = new URL(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href);
  clean.search = clean.hash = '';
  if (document.body.classList.contains('page-not-found')) clean.pathname = '/404/';
  const params = new URLSearchParams(location.search);
  const piece = params.get('utm_content') || '';
  const campaign = campaigns.find(entry => entry.name === params.get('utm_campaign')
    && entry.medium === params.get('utm_medium') && entry.pieces.includes(piece));
  if (params.get('utm_source') === 'linkedin' && campaign) {
    clean.search = new URLSearchParams({ utm_source: 'linkedin', utm_medium: campaign.medium,
      utm_campaign: campaign.name, utm_content: piece }).toString();
  }
  let referrer = '';
  try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch { /* Sin referente válido. */ }
  return { page_location: clean.href, page_referrer: referrer, page_title: document.title };
}

function clearCookies() {
  let cookies: string;
  try { cookies = document.cookie; } catch { return; }
  for (const cookie of cookies.split(';')) {
    const name = cookie.trim().split('=')[0];
    if (!/^_ga(?:_[A-Z0-9]+)?$/.test(name)) continue;
    for (const domain of ['', '; Domain=gomgora.com']) document.cookie = name + '=; Max-Age=0; Path=/' + domain;
  }
}

export function setupAnalytics(root: HTMLElement) {
  const id = root.dataset.measurement || '';
  if (!/^G-[A-Z0-9]+$/.test(id) || location.origin !== 'https://gomgora.com') return;
  const panel = root.querySelector<HTMLElement>('#analytics-panel')!;
  const settings = root.querySelector<HTMLButtonElement>('.settings')!;
  const state = root.querySelector<HTMLElement>('.state')!;
  const initial = preference();
  let edited = false;
  // Ofrecer la elección al principio de la navegación con teclado sin mover el foco.
  if (!initial) document.querySelector('.skip-link')?.after(panel);
  let active = false;
  const layer: IArguments[] = [];
  function tag(...args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params -- El protocolo de gtag distingue Arguments de un array de comandos de Tag Manager.
    if (args.length) layer.push(arguments);
  }

  function enable() {
    if (active) return;
    active = true;
    Object.assign(window, { dataLayer: layer, gtag: tag });
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    tag('js', new Date());
    tag('config', id, { ...pageDetails(), send_page_view: false, cookie_expires: duration, cookie_update: false,
      allow_google_signals: false, allow_ad_personalization_signals: false });
    tag('event', 'page_view');
    const service = document.querySelector<HTMLElement>('.detail[data-service]')?.dataset.service;
    if (service && services.has(service)) tag('event', 'view_service', { service });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }

  function stop() {
    active = false;
    Object.assign(window, { ['ga-disable-' + id]: true });
    clearCookies();
    location.reload();
  }
  function display(open: boolean) {
    panel.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
    state.textContent = !open || preference() ? (active ? 'Analítica activada.' : 'Analítica desactivada.') : '';
  }
  root.hidden = false;
  if (initial === 'yes') enable();
  else clearCookies();
  display(!initial);
  settings.addEventListener('click', () => {
    edited = true;
    root.append(panel);
    display(true);
    panel.querySelector('button')?.focus();
  });
  panel.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach(button => button.addEventListener('click', () => {
    const value = button.dataset.choice;
    try { localStorage.setItem(preferenceKey, JSON.stringify({ value, until: Date.now() + duration * 1000 })); }
    catch { /* La elección solo se aplica a la página actual. */ }
    if (value === 'yes') enable();
    else if (active) stop();
    else clearCookies();
    display(false);
    if (edited) settings.focus();
  }));
  function sync() {
    const current = preference();
    if (active && current !== 'yes') stop();
    else if (!active && current === 'yes') { enable(); display(false); }
    else display(!current);
  }
  window.addEventListener('storage', e => { if (!e.key || e.key === preferenceKey) sync(); });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });

  const tried = new Set<string>();
  document.addEventListener('click', event => {
    if (!active || !(event.target instanceof Element)) return;
    const demo = event.target.closest<HTMLElement>('[data-demo]')?.dataset.demo;
    if (demo) {
      if (services.has(demo) && !tried.has(demo) && event.target.closest('button,input,select,video,[role="button"]')) {
        tried.add(demo);
        tag('event', 'demo_interaction', { service: demo });
      }
      return;
    }
    const href = event.target.closest('a')?.getAttribute('href');
    if (!href) return;
    if (href === 'https://wa.me/' + root.dataset.whatsapp) tag('event', 'contact_whatsapp');
    else if (href === 'mailto:' + root.dataset.email) tag('event', 'contact_email');
    else if (root.dataset.phones?.split(',').some(phone => href === 'tel:' + phone)) tag('event', 'contact_phone');
  }, true);
  document.addEventListener('gomgora:lead', event => {
    if (!active || !(event instanceof CustomEvent)) return;
    const service = event.detail;
    if (services.has(service) || service === 'no_definido') tag('event', 'generate_lead', { service });
  });
}
