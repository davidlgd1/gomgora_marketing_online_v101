import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { siteConfig } from '../src/config/site';

const origin = siteConfig.url;
const tag = 'https://www.googletagmanager.com/gtag/js?id=G-TEST123456';
const calls = (page: Page) => page.evaluate(() => {
  const queue = (window as Window & { dataLayer?: IArguments[] }).dataLayer ?? [];
  return queue.map(call => Array.from(call));
});
const events = async (page: Page) => (await calls(page)).filter(c => c[0] === 'event').map(c => c[1]);

// Simulamos el origen de producción con el HTML local. Ninguna petición sale del equipo.
async function isolate(page: Page, baseURL: string) {
  const external: string[] = [];
  await page.route('**/*', async route => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin === origin && req.method() === 'GET') {
      const response = await page.request.get(baseURL + url.pathname, { maxRedirects: 0 });
      if (req.resourceType() !== 'document') return route.fulfill({ response });
      const body = (await response.text()).replace(/data-measurement(?:="[^"]*")?/, 'data-measurement="G-TEST123456"');
      return route.fulfill({ response, body });
    }
    external.push(req.url());
    if (req.url() === tag) return route.fulfill({ contentType: 'application/javascript', body: '/* prueba */' });
    return route.abort();
  });
  return external;
}

test('GA4 · consentimiento, privacidad, campañas, demos y retirada', async ({ page, baseURL }, info) => {
  const external = await isolate(page, baseURL!);
  const path = origin + '/soluciones/escala-tiendas-online/';
  const campaign = '?utm_source=linkedin&utm_medium=organic_social&utm_campaign=presentacion_gomgora&utm_content=escala';
  await page.goto(path + campaign);
  const panel = page.locator('#analytics-panel');
  const settings = page.getByRole('button', { name: 'Configurar cookies' });
  await expect(panel).toBeVisible();
  expect(external).toEqual([]);
  expect(await calls(page)).toEqual([]);
  const policy = panel.getByRole('link', { name: 'Política de cookies' });
  await expect(policy).toBeVisible();
  expect(await policy.evaluate(link => {
    const rect = link.getBoundingClientRect();
    return rect.width >= 44 && rect.height >= 44 && rect.left >= 0 && rect.right <= innerWidth;
  })).toBe(true);
  const audit = await new AxeBuilder({ page }).include('#analytics-panel').withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  expect(audit.violations.map(v => v.id)).toEqual([]);
  await info.attach('consentimiento', { body: await panel.screenshot(), contentType: 'image/png' });
  await panel.getByText('Rechazar').click();
  await page.reload();
  await expect(settings).toBeVisible();
  await expect(panel).toBeHidden();
  expect(external).toEqual([]);
  await page.goto(path + campaign + '&email=prueba%40example.org#dato');
  await settings.click();
  await page.getByRole('button', {name:'Aceptar', exact:true}).click();
  await expect.poll(() => external.slice()).toEqual([tag]);
  const config = (await calls(page)).find(c => c[0] === 'config');
  expect(config?.[2]).toMatchObject({ page_location:path + campaign, send_page_view:false, allow_google_signals:false });
  expect(await events(page)).toEqual(['page_view','view_service']);
  await page.locator('.shop .photos').click();
  await page.locator('.shop .photos').click();
  await page.evaluate(() => {
    document.addEventListener('click', e => e.preventDefault());
    for (const selector of ['.share-menu a[href^="https://wa.me/"]', '.contact-links .whatsapp', '.contact-links .call', '.contact-links .email']) {
      document.querySelector<HTMLAnchorElement>(selector)!.click();
    }
  });
  expect(await events(page)).toEqual(['page_view','view_service','demo_interaction','contact_whatsapp','contact_phone','contact_email']);
  expect(JSON.stringify(await calls(page))).not.toMatch(/example.org|#dato|wa\.me|@gomgora|646753270/);
  await page.goto(origin + '/contacto/?utm_content=prueba%40example.org');
  expect(await events(page)).toEqual(['page_view']);
  expect(JSON.stringify(await calls(page))).not.toContain('example.org');
  await page.evaluate(() => { document.cookie = '_ga=demo; Path=/'; });
  await settings.click();
  await Promise.all([page.waitForEvent('load'), panel.getByText('Rechazar').click()]);
  await expect(settings).toBeVisible();
  expect(await calls(page)).toEqual([]);
  expect(await page.evaluate(() => document.cookie)).not.toContain('_ga=');
  await page.goto(origin + '/mesa/');
  await expect(page.locator('#analytics-choice')).toHaveCount(0);
  expect(external).toEqual([tag,tag]);
});

test('GA4 · solo una consulta aceptada, sin datos de contacto', async ({ page, baseURL }) => {
  await isolate(page, baseURL!);
  await page.clock.install();
  await page.goto(origin + '/contacto/');
  let attempts = 0;
  await page.route('https://formspree.io/**', route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({headers:{
      'Access-Control-Allow-Origin':origin, 'Access-Control-Allow-Headers':'content-type', 'Access-Control-Allow-Methods':'POST',
    }});
    return route.fulfill({status: ++attempts === 1 ? 503 : 200, json: {},headers:{'Access-Control-Allow-Origin':origin}});
  });
  await page.locator('#analytics-panel').getByText('Aceptar').click();
  const submit = page.locator('#contact-submit');
  await submit.click();
  expect(await events(page)).toEqual(['page_view']);
  await page.locator('[name=solucion][value=no_definido]').check();
  for (const select of await page.locator('#contact-form select:enabled').all()) await select.selectOption({index:1});
  await page.locator('#nombre').fill('Nombre privado');
  await page.locator('#correo').fill('cliente@example.org');
  await page.locator('textarea:enabled').fill('Mensaje privado');
  await page.locator('[name=consentimiento]').check();
  await page.clock.fastForward(3100);
  await submit.click();
  await expect(page.locator('#form-status')).toContainText('Inténtalo de nuevo');
  expect(await events(page)).toEqual(['page_view']);
  await submit.click();
  await expect(page.locator('#form-status')).toHaveAttribute('data-tone','success');
  expect(attempts).toBe(2);
  expect(await events(page)).toEqual(['page_view','generate_lead']);
  expect(JSON.stringify(await calls(page))).not.toMatch(/privado|cliente|example.org|correo|telefono|mensaje/i);
});

test('GA4 · atribución del perfil personal y límites por servicio', async ({ page, baseURL }) => {
  const external = await isolate(page, baseURL!);
  const post = origin + '/blog/visibilidad-google-maps/?utm_source=linkedin&utm_medium=social&utm_campaign=taller_2027&utm_content=g01_a';
  await page.goto(post);
  await page.locator('#analytics-panel').getByText('Aceptar').click();
  expect((await calls(page)).find(c => c[0] === 'config')?.[2]).toMatchObject({page_location:post});
  const pages = ['impulso-lanzamiento-digital','escala-tiendas-online','pulso-redes-sociales','territorio-seo-local','escena-videos-ugc'];
  for (const slug of pages) {
    await page.goto(origin + '/soluciones/' + slug + '/');
    const key = slug.split('-')[0];
    const demo = page.locator('[data-demo="' + key + '"]');
    await demo.locator('button,input').first().dispatchEvent('click');
    await demo.locator('button,input').first().dispatchEvent('click');
    expect((await calls(page)).filter(c => c[0] === 'event')).toEqual([
      ['event','page_view'], ['event','view_service',{service:key}], ['event','demo_interaction',{service:key}],
    ]);
  }
  expect(external.every(url => url === tag)).toBe(true);
});

test('GA4 · rechazo con almacenamiento bloqueado', async ({ page, baseURL }) => {
  const external = await isolate(page, baseURL!);
  await page.addInitScript(() => {
    const get = () => { throw new DOMException('Bloqueado', 'SecurityError'); };
    Object.defineProperty(document, 'cookie', { get });
    Object.defineProperty(window, 'localStorage', { get });
  });
  await page.goto(origin + '/');
  const panel = page.locator('#analytics-panel');
  await panel.getByText('Rechazar').click();
  await expect(panel).toBeHidden();
  await expect(page.getByText('Analítica desactivada.')).toHaveCount(1);
  expect(external).toEqual([]);
  expect(await calls(page)).toEqual([]);
});
