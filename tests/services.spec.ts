import { expect, test, type Page, type TestInfo } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { legalAddress, siteConfig } from '../src/config/site';
import { comparison } from '../src/data/comparison';
import { navigation } from '../src/data/navigation';
import { guides } from '../src/data/resources';
import { services } from '../src/data/services';
import { comparisonOgImage, socialCopy } from '../src/data/social';
import { homeFaqs, homeMethod } from '../src/data/home';

async function audit(page: Page, info: TestInfo, state: string, scope?: string) {
  const builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']);
  if (scope) builder.include(scope);
  const { violations, incomplete } = await builder.analyze();
  await info.attach(state, { body: JSON.stringify({ violations, incomplete }), contentType: 'application/json' });
  expect.soft(violations.map(v => [v.id, v.nodes[0].target, v.nodes[0].failureSummary]), state).toEqual([]);
}

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', route => {
    const req = route.request();
    return req.url().startsWith(baseURL + '/') && req.method() === 'GET' ? route.continue() : route.abort();
  });
});

const missingPath = '/ruta-inexistente/ejemplo/';

const publishedArticles = [
  { slug: 'visibilidad-google-maps', service: services.territorio, topics: ['SEO', 'Marketing'] },
  { slug: 'web-para-abrir-un-negocio', service: services.impulso, topics: ['Marketing', 'SEO'] },
  { slug: 'whatsapp-o-tienda-online', service: services.escala, topics: ['Marketing', 'Aplicaciones'] },
  { slug: 'preguntas-clientes-calendario-redes', service: services.pulso, topics: ['Contenidos', 'Marketing'] },
  { slug: 'primeros-segundos-video-producto', service: services.escena, topics: ['Publicidad', 'Contenidos'] },
];

const editorial = process.env.GOMGORA_EDITORIAL === '1';
const workshops = [
  { title: 'Pulso', slug: 'preguntas-clientes-calendario-redes', guide: 'redes', key: 'pulso' },
  { title: 'Escena', slug: 'primeros-segundos-video-producto', guide: 'video', key: 'escena' },
] as const;

for (const { title, slug, guide, key } of workshops) {
  const path = '/blog/' + slug + '/';
  const published = publishedArticles.some(item => item.slug === slug);
  if (!editorial && !published) {
    test('Blog · ' + title + ' queda fuera de producción mientras sea borrador', async ({ request }) => {
      expect((await request.get(path)).status()).toBe(404);
    });
    continue;
  }

  test('Blog · ' + title + ' con teclado, recursos y metadatos', async ({ page }, info) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.url());
    });
    expect((await page.goto(path))?.status()).toBe(200);
    const image = '/og/blog/' + slug + '.png';
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name=robots][content*=noindex]')).toHaveCount(editorial ? 1 : 0);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', siteConfig.url + path);
    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      await expect(page.locator(selector)).toHaveAttribute('content', siteConfig.url + image);
    }
    await expect(page.locator('.share-menu .preview img')).toHaveAttribute('src', image);
    await expect(page.locator('.sources a[target="_blank"][rel="noopener noreferrer"]')).toHaveCount(2);
    await expect(page.locator('.guide a').first()).toHaveAttribute('href', '/recursos/#' + guide);
    await expect(page.locator('.guide a').last()).toHaveAttribute('href', services[key].href);
    await page.locator('.try').press('Enter');
    const demo = page.locator('#ejemplo');
    await expect(demo).toBeInViewport();
    await expect(demo.locator('video[autoplay]')).toHaveCount(0);
    await audit(page, info, 'blog-' + key, 'main');
    if (key === 'pulso') {
      const questions = demo.locator('[name=pregunta]');
      await expect(questions).toHaveCount(5);
      const video = demo.locator('video');
      await video.evaluate(element => (element as HTMLVideoElement).play());
      for (let i = 0; i < 5; i++) {
        if (i) await questions.nth(i - 1).press('ArrowDown');
        await expect(questions.nth(i)).toBeChecked();
        await expect(demo.locator('.preview:visible')).toHaveId('idea-' + i);
        const pictures = demo.locator('#idea-' + i + ' .slide input');
        if (i === 2 || i === 4) {
          await expect(pictures).toHaveCount(i === 2 ? 3 : 2);
          for (const picture of await pictures.all()) {
            await picture.press('Space');
            await expect(picture).toBeChecked();
            await expect(demo.locator('.slide img:visible')).toHaveCount(1);
          }
        }
      }
      await expect(video).toHaveJSProperty('paused', true);
      await demo.locator('summary').press('Enter');
      await demo.getByLabel('¿Qué te preguntan?').fill('¿Puedo ir el <sábado>?');
      await demo.getByLabel('¿Qué contestarías?').fill('Sí, por la mañana.');
      await demo.getByLabel('¿Cuál es el siguiente paso?').fill('Consulta el horario.');
      await expect(demo.locator('[data-preview]')).toHaveText('¿Puedo ir el <sábado>? Sí, por la mañana. Consulta el horario.');
      await audit(page, info, 'blog-calendario-borrador', '#ejemplo');
      await demo.getByRole('button', { name: 'Borrar mi borrador' }).press('Enter');
      await expect(demo.locator('[data-copy]')).toBeHidden();
      await expect(demo.getByLabel('¿Qué te preguntan?')).toBeFocused();
      const pending = page.waitForEvent('download');
      await demo.locator('a[download]').press('Enter');
      const file = await pending;
      expect(file.suggestedFilename()).toBe('calendario-cuatro-semanas.pdf');
      expect(await file.failure()).toBeNull();
    } else {
      const videos = demo.locator('video');
      await expect(videos).toHaveCount(2);
      for (const video of await videos.all()) {
        await expect(video).toHaveAttribute('preload', 'none');
        await expect(video).toHaveJSProperty('paused', true);
        await video.evaluate(element => (element as HTMLVideoElement).play());
        expect(await video.evaluate(element => (element as HTMLVideoElement).duration)).toBeCloseTo(6, 1);
      }
      await expect(videos.first()).toHaveJSProperty('paused', true);
      if (info.project.name === '1440') {
        const pair = demo.locator('[data-both]');
        await pair.press('Enter');
        for (const video of await videos.all()) await expect(video).toHaveJSProperty('paused', false);
        await pair.press('Enter');
        await demo.locator('[data-rewind]').press('Enter');
        for (const video of await videos.all()) await expect(video).toHaveJSProperty('currentTime', 0);
      }
      for (const text of await demo.locator('summary').all()) await text.press('Enter');
      await expect(demo.locator('details[open]')).toHaveCount(2);
      await demo.getByLabel('El desayuno').press('Space');
      await expect(demo.locator('#meta-0')).toBeVisible();
      await demo.getByLabel('El desayuno').press('ArrowRight');
      await expect(demo.locator('#meta-1')).toBeVisible();
      await expect(demo.locator('#meta-0')).toBeHidden();
      await audit(page, info, 'blog-dos-guiones', '#ejemplo');
    }
    expect(errors).toEqual([]);
  });

  test.describe('Sin scripts · ' + title, () => {
    test.use({ javaScriptEnabled: false });
    test('Blog · ' + title + ' mantiene el ejemplo sin JavaScript', async ({ page }) => {
      expect((await page.goto(path))?.status()).toBe(200);
      const demo = page.locator('#ejemplo');
      if (key === 'pulso') {
        await demo.getByRole('radio', { name: /primera clase/ }).press('Space');
        await demo.getByRole('radio', { name: /Foto 2 de 3/ }).press('Space');
        await expect(demo.locator('.slide img:visible')).toHaveAttribute('src', '/demos/interior.webp');
        await expect(demo.locator('a[download]')).toBeVisible();
      } else {
        await expect(demo.locator('video[controls]')).toHaveCount(2);
        await demo.locator('summary').last().press('Enter');
        await expect(demo.locator('#guion-pincel')).toBeVisible();
        await demo.getByLabel('El dibujo').press('Space');
        await expect(demo.locator('#meta-1')).toBeVisible();
      }
    });
  });
}

test('Blog · el RSS solo anuncia lecturas publicadas con enlaces canónicos', async ({ page, request }) => {
  await page.goto('/blog/');
  await expect(page.locator('link[type="application/rss+xml"]')).toHaveAttribute('href', siteConfig.url + '/feed.xml');
  const feed = await request.get('/feed.xml');
  expect(feed.status()).toBe(200);
  const items = await page.evaluate(source => {
    const xml = new DOMParser().parseFromString(source, 'application/xml');
    return Array.from(xml.querySelectorAll('rss > channel > item'), item => ({
      title: item.querySelector('title')?.textContent,
      href: item.querySelector('link')?.textContent,
      id: item.querySelector('guid')?.textContent,
    }));
  }, await feed.text());
  expect(items.map(item => item.href).sort()).toEqual(
    publishedArticles.map(article => siteConfig.url + '/blog/' + article.slug + '/').sort(),
  );
  for (const item of items) {
    expect(item.id).toBe(item.href);
    expect(item.title).toBeTruthy();
  }
});

test('Blog · el sitemap y el listado solo incluyen lecturas publicadas', async ({ page, request }) => {
  const paths = publishedArticles.map(article => '/blog/' + article.slug + '/');
  const sitemap = await request.get('/sitemap-0.xml');
  expect(sitemap.status()).toBe(200);
  const locations = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  const blogUrls = ['/blog/', ...paths].map(path => siteConfig.url + path);
  expect(locations.filter(url => url.startsWith(siteConfig.url + '/blog/')).sort()).toEqual(blogUrls.sort());
  await page.goto('/blog/');
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  const links = await page.locator('#lecturas [data-filter] a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
  expect(links.sort()).toEqual(paths.sort());
  for (const path of paths) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    const related = await page.locator('.related li a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
    expect(related.every(link => link && link !== path && paths.includes(link))).toBe(true);
  }
});

test('Blog · explorar los servicios con artículos publicados, temas y guías', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  expect((await page.goto('/blog/'))?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('El taller de Gomgora.');
  await expect(page.locator('main').getByRole('link', { name: 'Guías prácticas', exact: true })).toHaveAttribute('href', '/recursos/');
  const filters = page.getByRole('group', { name: 'Filtrar por servicio' }).getByRole('button');
  const topics = page.getByRole('group', { name: 'Filtrar por tema' });
  const list = page.locator('#lecturas [data-filter]:visible');
  const activeServices = Object.values(services).filter(service => publishedArticles.some(a => a.service === service));
  await expect(filters).toHaveCount(activeServices.length);
  await expect(list).toHaveCount(publishedArticles.length - 1);
  await audit(page, info, 'blog-portada');
  for (const [i, service] of activeServices.entries()) {
    const filter = filters.nth(i);
    await expect(filter).toContainText(service.shortName);
    await filter.press('Enter');
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
    await expect(list).toHaveCount(publishedArticles.filter(a => a.service === service).length);
    for (const item of await list.all()) await expect(item).toHaveAttribute('data-filter', new RegExp('^' + service.key));
  }
  const byTopic = (topic: string) => publishedArticles.filter(a => a.topics.includes(topic)).length;
  await topics.getByRole('button', { name: 'SEO', exact: true }).click();
  await expect(list).toHaveCount(byTopic('SEO'));
  await audit(page, info, 'blog-filtro-seo', '.library');
  await page.reload();
  await expect(list).toHaveCount(byTopic('SEO'));
  await topics.getByRole('button', { name: 'Aplicaciones' }).press('Space');
  await expect(list).toHaveCount(byTopic('Aplicaciones'));
  await topics.getByRole('button', { name: 'Todos' }).click();
  await expect(list).toHaveCount(publishedArticles.length - 1);
  await expect(page.locator('[aria-pressed=true]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('Blog · leer, comparar búsquedas, compartir y abrir la guía', async ({ page }, info) => {
  await page.goto('/blog/');
  await page.locator('.feature').press('Enter');
  await expect(page).toHaveURL('/blog/visibilidad-google-maps/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Google Maps');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  const index = page.getByRole('navigation', { name: 'Índice del artículo' });
  await index.getByRole('link').first().press('Enter');
  await expect(page.locator('#ejemplo')).toBeInViewport();
  await page.getByRole('radio', { name: 'Por nombre' }).press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Por servicio' })).toBeChecked();
  await expect(page.locator('.case.service')).toBeVisible();
  await expect(page.locator('.case.brand')).toBeHidden();
  await expect(page.locator('.alternatives')).toHaveCSS('opacity', '1');
  await audit(page, info, 'blog-lectura');
  await index.getByRole('link').last().click();
  await expect(page.locator('.prose h2').last()).toBeInViewport();
  await expect(page.locator('.sources a[target="_blank"][rel="noopener noreferrer"]')).toHaveCount(4);
  const share = page.locator('.share-menu');
  await share.locator('summary').press('Enter');
  await expect(share.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href',
    'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(siteConfig.url + '/blog/visibilidad-google-maps/'));
  await audit(page, info, 'blog-compartir', '.share-menu');
  await page.keyboard.press('Escape');
  await expect(page.locator('.guide a').last()).toHaveAttribute('href', services.territorio.href);
  await page.locator('.guide a').first().click();
  await expect(page).toHaveURL('/recursos/#google');
  await expect(page.locator('#google h2')).toBeInViewport();
});

test('Blog · ejemplo de Maps, hoja rellenable y decisiones según el resultado', async ({ page }, info) => {
  const path = '/blog/visibilidad-google-maps/';
  await page.goto(path);
  const socialTitle = '¿Te encuentran en Google Maps sin saber tu nombre?';
  const image = '/og/blog/visibilidad-google-maps.png';
  await expect(page.locator('h1')).toHaveText('¿Solo te encuentran por tu nombre en Google Maps?');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteConfig.url + path);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', socialTitle);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', siteConfig.url + image);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', siteConfig.url + image);
  await expect(page.locator('.share-menu .preview img')).toHaveAttribute('src', image);
  await expect(page.locator('.share-menu .preview strong')).toHaveText(socialTitle);
  await page.getByRole('link', { name: 'Probar las dos búsquedas' }).press('Enter');
  await expect(page.locator('#ejemplo')).toBeInViewport();
  await expect(page.locator('.alternatives')).toHaveCSS('opacity', '0');
  const file = page.getByRole('link', { name: /Descargar la hoja/ });
  const pending = page.waitForEvent('download');
  await file.press('Enter');
  const download = await pending;
  expect(download.suggestedFilename()).toBe('prueba-google-maps.pdf');
  expect(await download.failure()).toBeNull();
  const cases = page.locator('.prose details');
  await expect(cases).toHaveCount(4);
  for (const item of await cases.all()) {
    await item.locator('summary').press('Enter');
    await expect(item.locator('p')).toBeVisible();
  }
  await audit(page, info, 'blog-decisiones', 'article');
  for (const item of await cases.all()) {
    await item.locator('summary').press('Space');
    await expect(item.locator('p')).toBeHidden();
  }
});

test('Blog · primera visita al taller y consulta simulada de dos plazas', async ({ page }, info) => {
  const path = '/blog/web-para-abrir-un-negocio/';
  const image = '/og/blog/web-para-abrir-un-negocio.png';
  await page.goto(path);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteConfig.url + path);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', siteConfig.url + image);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', siteConfig.url + image);
  await expect(page.locator('.share-menu .preview img')).toHaveAttribute('src', image);
  await expect(page.locator('.share-menu .preview strong')).toHaveText('¿Tu web está lista para la primera visita?');
  await page.getByRole('link', { name: 'Probar la web del taller' }).press('Enter');
  const demo = page.getByRole('region', { name: 'La primera visita' });
  const controls = demo.getByRole('checkbox');
  const action = demo.locator('summary');
  await expect(controls).toHaveCount(3);
  await expect(demo.locator('a, form, button')).toHaveCount(0);
  await expect(demo.getByText('Dale forma a tu creatividad')).toBeVisible();
  await audit(page, info, 'blog-apertura');
  await action.press('Enter');
  await expect(demo.getByText('Contacta con nosotros')).toBeVisible();
  await action.press('Space');
  // Recorrer las ocho combinaciones cambiando solo una mejora en cada paso.
  for (const mask of [0, 1, 3, 2, 6, 4, 5, 7]) {
    for (let i = 0; i < 3; i++) {
      const input = controls.nth(i);
      if (await input.isChecked() !== Boolean(mask & (1 << i))) await input.press('Space');
    }
    await expect(demo.locator('.subject:visible strong')).toHaveText(mask & 1 ? /Pinta tu primera/ : /creatividad/);
    await expect(demo.locator('.copy .time:visible')).toContainText(mask & 2 ? /11 a 13 h/ : /Te esperamos/);
    await expect(action.locator('span:visible')).toHaveText(mask & 4 ? 'Consultar dos plazas' : 'Más información');
    await expect(demo.locator('.lesson > span:visible')).toHaveCount(1);
  }
  await expect(demo.locator('.complete')).toBeVisible();
  await action.press('Enter');
  await expect(action.locator('span:visible')).toHaveText('Volver a la portada');
  await expect(demo.getByText('Ejemplo de consulta')).toBeVisible();
  await expect(demo.getByText(/Es una consulta\. Espera la confirmación/)).toBeVisible();
  await expect(demo.locator('.answer .improved.request p').first()).toHaveText(/sábado 30 a las 11/);
  await audit(page, info, 'blog-plazas', 'article');
  await action.press('Enter');
  await expect(page).toHaveURL(path + '#ejemplo');
  await expect(page.locator('.guide a').first()).toHaveAttribute('href', '/recursos/#web');
  await expect(page.locator('.guide a').last()).toHaveAttribute('href', services.impulso.href);
  await expect(page.locator('.sources a[target="_blank"][rel="noopener noreferrer"]')).toHaveCount(3);
});

test('Blog · compara un pedido por WhatsApp y por tienda con cambio de entrega', async ({ page }, info) => {
  const path = '/blog/whatsapp-o-tienda-online/';
  const image = '/og/blog/whatsapp-o-tienda-online.png';
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(path);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteConfig.url + path);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', siteConfig.url + image);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', siteConfig.url + image);
  await expect(page.locator('.share-menu .preview img')).toHaveAttribute('src', image);
  await page.getByRole('link', { name: 'Simular el mismo pedido' }).press('Enter');
  const demo = page.getByRole('region', { name: 'Un pedido, dos caminos' });
  const button = (name: string) => demo.locator('[data-' + name + ']');
  const press = (name: string) => button(name).press('Enter');
  await expect(demo.locator('form, a')).toHaveCount(0);
  await audit(page, info, 'blog-pedido');
  await press('start=chat');
  await expect(button('channel')).toBeFocused();
  await audit(page, info, 'blog-preguntas', 'article');
  for (const original of [0, 1]) {
    const initial = original ? 'Envío a Montequinto' : 'Recogida en el taller';
    const last = original ? 'Recogida en el taller' : 'Envío a Montequinto';
    if (original) {
      await demo.getByRole('radio', { name: initial }).press('Space');
      await press('start=shop');
    }
    for (const channel of original ? ['shop', 'chat'] : ['chat', 'shop']) {
      if (channel === 'chat') {
        await expect(button('reserve')).toBeHidden();
        await press('ask=card');
        await press('ask=delivery');
        await press('ask=color');
      } else {
        await expect(button('questions')).toBeHidden();
      }
      await expect(button('card')).toHaveText('«Para mamá»');
      await expect(button('color')).toHaveText('Azul');
      await expect(button('delivery')).toHaveText(initial);
      await press('reserve');
      if (original) {
        await press('choose="1"');
        await expect(button('warning')).toContainText('Revisa el último mensaje');
        await expect(button('finish')).toBeHidden();
      }
      await press('choose="' + (1 - original) + '"');
      await expect(button('warning')).toBeEmpty();
      await expect(button('delivery')).toHaveText(last);
      await expect(button('message')).toContainText(original ? 'Retira los portes' : 'dirección');
      await press('finish');
      await expect(button('receipt')).toContainText(last);
      await expect(demo.locator('[data-result=' + channel + '] b')).toContainText(((channel === 'chat' ? 6 : 3) + original) + ' acciones');
      if (await button('next').isVisible()) await press('next');
    }
    await expect(demo.locator('[data-result]:visible')).toHaveCount(2);
    await expect(button('next')).toBeHidden();
    if (!original) await press('reset');
  }
  await page.locator('.prose a[href="#cuenta"]').press('Enter');
  const inputs = demo.getByRole('spinbutton');
  const result = demo.locator('output');
  await expect(result).toHaveText(/10 minutos más/);
  await expect(result).toContainText('23 pedidos al mes');
  await inputs.first().fill('23');
  await expect(result).toContainText('2 minutos menos');
  await inputs.first().fill('40');
  await expect(result).toHaveText(/70 minutos menos/);
  await inputs.last().fill('160');
  await expect(result).toHaveText(/mismo tiempo/);
  await expect(result).toContainText('41 pedidos al mes');
  await inputs.nth(2).fill('8');
  await expect(result).toContainText('no reduce el trabajo');
  await inputs.nth(2).fill('7');
  await inputs.last().fill('0');
  await expect(result).toContainText('desde el primer pedido');
  for (const invalid of ['', '-1', '1.5']) {
    await inputs.first().fill(invalid);
    await expect(result).toHaveText(/números enteros/);
  }
  await press('defaults');
  await expect(result).toHaveText(/10 minutos más/);
  await audit(page, info, 'blog-comparacion', 'article');
  await expect(page.locator('.guide a').first()).toHaveAttribute('href', '/recursos/#tienda');
  await expect(page.locator('.guide a').last()).toHaveAttribute('href', services.escala.href);
  await expect(page.locator('.sources a[target="_blank"][rel="noopener noreferrer"]')).toHaveCount(3);
  for (const link of await page.locator('.prose a').all()) {
    expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  // axe necesita JavaScript. Auditar el HTML alternativo sin cargar el módulo de pedidos.
  await page.route('**/OrderExample.*.js', route => route.fulfill({ contentType: 'text/javascript', body: '' }));
  await page.goto(path);
  await expect(button('fallback')).toBeVisible();
  for (const summary of await demo.locator('summary').all()) await summary.press('Enter');
  await expect(demo.locator('details[open]')).toHaveCount(4);
  await audit(page, info, 'blog-pedido-alternativo', 'article');
  expect(errors).toEqual([]);
});

test('Inicio · cinco accesos, método, guías, preguntas y presupuesto', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url());
  });
  expect((await page.goto('/'))?.ok()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator('.hero');
  await expect(hero.locator('h1')).toHaveText('Diseño web y marketing para tu negocio.');
  await expect(hero.locator('.location')).toHaveText(siteConfig.address);
  await expect(hero.locator('a[href="#servicios"]')).toBeInViewport();
  await expect(hero.getByRole('link', { name: navigation.services.compare.label })).toHaveAttribute('href', navigation.services.compare.href);
  const choices = page.locator('.chooser a');
  const books = page.locator('.notebooks a');
  await expect(choices).toHaveCount(5);
  await expect(books).toHaveCount(5);
  await choices.first().focus();
  for (const [index, service] of Object.values(services).entries()) {
    if (index) await page.keyboard.press('Tab');
    const link = choices.nth(index);
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport();
    await expect(link).toHaveAttribute('href', service.href);
    await expect(link).toHaveAccessibleName(`${comparison[service.key].label} ${service.shortName}`);
    await expect(hero.locator('.studio-art .' + service.key)).toHaveCSS('transform', 'none');
    await expect(books.nth(index)).toHaveAttribute('href', '/recursos/#' + guides[service.key].id);
    await expect(books.nth(index)).toHaveAccessibleName(guides[service.key].title);
  }
  await audit(page, info, 'inicio-accesos', '.hero');
  const method = page.locator('.home-method');
  await expect(method.locator('li')).toHaveCount(homeMethod.length);
  await expect(method.locator('a.more')).toHaveAttribute('href', '/metodo/');
  await expect(method.locator('a.print')).toHaveAttribute('href', '/gomgora/');
  await method.locator('img').scrollIntoViewIfNeeded();
  await expect.poll(() => method.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('.home-guides .btn')).toHaveAttribute('href', '/recursos/');
  await books.last().focus();
  await expect(books.last().locator('.guide-label')).toBeVisible();
  await audit(page, info, 'inicio-guias', '.home-guides');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/recursos/#video');
  await expect(page.locator('#video h2')).toBeInViewport();
  await page.goBack();
  const faq = page.locator('.home-faq');
  await expect(faq.locator('summary')).toHaveCount(homeFaqs.length);
  await faq.locator('summary').first().press('Enter');
  await faq.locator('summary').last().press('Space');
  await expect(faq.locator('details[open]')).toHaveCount(1);
  await expect(faq.locator('.faq-answer').last()).toBeVisible();
  await audit(page, info, 'inicio-ultima-pregunta', '.home-faq');
  await page.locator('.home-end a').click();
  await expect(page).toHaveURL(navigation.cta.href);
  expect(errors).toEqual([]);
});

test('Error 404 · recuperación, cinco servicios y teclado', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400 && response.request().resourceType() !== 'document') errors.push(response.url());
  });
  const response = await page.goto(missingPath);
  expect(response?.status()).toBe(404);
  await expect(page).toHaveURL(missingPath);
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Error 404. No encontramos esta página.');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
  await page.evaluate(() => document.fonts.ready);
  const main = page.getByRole('main');
  const home = main.getByRole('link', { name: 'Volver al inicio' });
  const contact = main.getByRole('link', { name: 'Contactar' });
  const compare = main.getByRole('link', { name: navigation.services.compare.label });
  await expect(home).toHaveAttribute('href', '/');
  await expect(contact).toHaveAttribute('href', '/contacto/');
  await expect(compare).toHaveAttribute('href', navigation.services.compare.href);
  const folders = main.locator('.folder');
  await expect(folders).toHaveCount(5);
  await expect(main.locator('.search-art [data-expression="search"]')).toBeVisible();
  await expect(main.locator('.search-art .pupils')).toHaveCSS('transform', 'none');
  await audit(page, info, '404-inicial');
  const trigger = page.locator('#site-header summary');
  await trigger.press('Enter');
  await expect(page.locator('#service-menu')).toBeVisible();
  await audit(page, info, '404-menu');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await home.focus();
  await page.keyboard.press('Tab');
  await expect(contact).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(compare).toBeFocused();
  for (const [index, service] of Object.values(services).entries()) {
    const link = folders.nth(index);
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport();
    await expect(link).toHaveAccessibleName(new RegExp(service.name));
    await expect(link).toHaveAttribute('href', service.href);
  }
  await audit(page, info, '404-servicio-en-foco', 'main');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(services.escena.href);
  await page.goBack();
  await home.click();
  await expect(page).toHaveURL('/');
  expect(errors).toEqual([]);
});

test('Domicilio completo solo en el aviso legal', async ({ page }, info) => {
  expect((await page.goto('/aviso-legal/'))?.ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'Aviso legal', level: 1 })).toBeVisible();
  await expect(page.locator('dl div').filter({ hasText: 'Domicilio' }).locator('dd')).toHaveText(legalAddress);
  await expect(page.getByText(legalAddress, { exact: true })).toBeVisible();
  await expect(page.locator('.site-footer-address')).toHaveText(siteConfig.address);
  await expect(page.locator('footer')).not.toContainText(legalAddress);
  await page.evaluate(() => document.fonts.ready);
  await audit(page, info, 'aviso-legal');

  for (const path of ['/', '/contacto/', '/politica-privacidad/', '/politica-cookies/', '/gomgora/', services.territorio.href]) {
    expect((await page.goto(path))?.ok()).toBe(true);
    await expect(page.locator('.site-footer-address')).toHaveText('Alcalá de Guadaíra, Sevilla');
    expect(await page.content(), path).not.toContain(legalAddress);
  }
});

test('Documentos legales · lectura, índice, anclas y documentos relacionados', async ({ page }, info) => {
  const mobile = info.project.name === '375';
  const expectedSections = { notice: 7, privacy: 10, cookies: 6 };
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const doc of navigation.legal) {
    expect((await page.goto(doc.href))?.ok()).toBe(true);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(doc.label);
    await page.evaluate(() => document.fonts.ready);
    const toc = page.getByRole('navigation', { name: 'Índice del documento' });
    const toggle = toc.getByRole('button', { name: 'Índice' });
    const entries = toc.locator('a');
    const headings = page.locator('article h2');
    const ids = await headings.evaluateAll(nodes => nodes.map(node => '#' + node.id));
    expect(ids).toHaveLength(expectedSections[doc.key]);
    expect(await entries.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))).toEqual(ids);
    await expect(entries.first()).toHaveAttribute('aria-current', 'location');
    await audit(page, info, doc.key + '-inicio');

    if (mobile) {
      await expect(entries.first()).toBeHidden();
      await toggle.press('Enter');
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await expect(entries.first()).toBeInViewport();
      await audit(page, info, doc.key + '-indice', 'main');
      await page.keyboard.press('Tab');
      await expect(entries.first()).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(toggle).toBeFocused();
      await expect(entries.first()).toBeHidden();
    }

    for (const [index, id] of ids.entries()) {
      if (mobile) await toggle.press('Space');
      await entries.nth(index).press('Enter');
      await expect(page).toHaveURL(doc.href + id);
      await expect(headings.nth(index)).toBeFocused();
      await expect(entries.nth(index)).toHaveAttribute('aria-current', 'location');
      if (mobile) await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      const gap = await headings.nth(index).evaluate(element => {
        const bar = document.querySelector('.contents-toggle')!.getClientRects().length ? '.document-index' : '#site-header';
        return element.getBoundingClientRect().top - document.querySelector(bar)!.getBoundingClientRect().bottom;
      });
      expect(gap, id).toBeGreaterThan(0);
    }
    await audit(page, info, doc.key + '-lectura', 'main');
    const related = page.getByRole('navigation', { name: 'Otros documentos legales' }).getByRole('link');
    expect(await related.evaluateAll(links => links.map(a => a.getAttribute('href'))))
      .toEqual(navigation.legal.filter(item => item.key !== doc.key).map(item => item.href));
    await expect(page.locator('article a[href="mailto:' + siteConfig.legalEmail + '"]').first()).toBeVisible();
    const links = page.locator('article a[target="_blank"]');
    await expect(links).toHaveCount({ notice: 0, privacy: 2, cookies: 4 }[doc.key]);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', /^https:\/\//);
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  }
  expect(errors).toEqual([]);
});

test('Recursos · portadas, tareas, impresión y enlaces', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  expect((await page.goto('/recursos/'))?.ok()).toBe(true);
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.print = () => document.body.setAttribute('data-print-test', location.hash);
  });
  const shelf = page.getByRole('navigation', { name: 'Guías prácticas' });
  const visible = page.locator('.guide:visible');
  await expect(shelf.getByRole('link')).toHaveCount(5);
  await expect(visible).toHaveCount(0);
  await expect(page.locator('.workshop a').first()).toHaveAttribute('href', navigation.services.demos.href);
  await expect(page.locator('.workshop a').last()).toHaveAttribute('href', navigation.services.compare.href);
  await audit(page, info, 'recursos-portadas');
  await page.emulateMedia({ media: 'print' });
  await expect(visible).toHaveCount(5);
  await page.emulateMedia({ media: 'screen' });

  for (const service of Object.values(services)) {
    const guide = guides[service.key];
    const cover = shelf.getByRole('link', { name: new RegExp(guide.title) });
    await cover.press('Enter');
    await expect(visible).toHaveId(guide.id);
    await expect(visible).toBeFocused();
    await expect(visible.locator('h2')).toBeInViewport();
    await expect(visible.locator('.learn')).toHaveAttribute('href', service.href);
    const boxes = visible.getByRole('checkbox');
    await expect(boxes).toHaveCount(5);
    await page.keyboard.press('Tab');
    await expect(visible.locator('.guide-head a')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(boxes.first()).toBeFocused();
    await page.keyboard.press('Space');
    await expect(visible.getByRole('status')).toHaveText('1 de 5 hechas');
    await expect(visible.locator('.stamp')).toBeHidden();
    await expect(cover.locator('[data-tally]')).toHaveText('1/5');
    await audit(page, info, 'recursos-' + guide.id, 'main');
    await visible.getByRole('button', { name: /Imprimir/ }).click();
    await expect(page.locator('body')).toHaveAttribute('data-print-test', '#' + guide.id);
    await page.emulateMedia({ media: 'print' });
    await expect(visible).toHaveCount(1);
    await expect(visible.locator('.notes')).toBeVisible();
    await expect(boxes.first()).toBeChecked();
    await expect(page.locator('#pie')).toBeHidden();
    await page.emulateMedia({ media: 'screen' });
    await visible.getByRole('link', { name: 'Ver otras guías' }).press('Enter');
    await expect(visible).toHaveCount(0);
    await expect(cover.locator('[data-tally]')).toBeVisible();
  }
  await shelf.getByRole('link').first().press('Enter');
  const tasks = visible.getByRole('checkbox');
  await expect(tasks.first()).toBeChecked();
  for (const task of await tasks.all()) await task.check();
  await expect(visible.getByRole('status')).toHaveText('¡Lista completa!');
  const stamp = visible.locator('.stamp');
  await expect(stamp).toBeVisible();
  // El sello está girado. Comprobar sus bordes evita el redondeo de IntersectionObserver.
  await expect.poll(() => stamp.evaluate(element => {
    const box = element.getBoundingClientRect();
    const header = document.querySelector('#site-header')?.getBoundingClientRect();
    return !!header && box.top >= header.bottom && box.bottom <= innerHeight &&
      box.left >= 0 && box.right <= innerWidth;
  })).toBe(true);
  await expect(stamp).toHaveCSS('animation-name', 'none');
  await audit(page, info, 'guia-completa', '#web');
  await page.emulateMedia({ media: 'print' });
  await expect(stamp).toBeVisible();
  await page.emulateMedia({ media: 'screen' });
  await tasks.first().uncheck();
  await expect(visible.getByRole('status')).toHaveText('4 de 5 hechas');
  await expect(stamp).toBeHidden();
  expect(errors).toEqual([]);
});

test('Textos al compartir · Inicio, comparador y servicios conservan sus metadatos SEO', async ({ page }) => {
  const pages = [
    {
      path: '/',
      seo: { title: `${siteConfig.tagline} | ${siteConfig.name}`, description: siteConfig.description },
      social: socialCopy.home,
    },
    {
      path: '/soluciones/',
      seo: {
        title: 'Comparar servicios de diseño web y marketing en Sevilla | Gomgora',
        description: 'Compara los servicios de diseño web, tiendas online, redes sociales, posicionamiento local en Google y vídeos de Gomgora en Sevilla.',
      },
      social: socialCopy.compare,
    },
    ...Object.values(services).map(service => ({
      path: service.href, seo: service.seo, social: socialCopy[service.key],
    })),
  ];
  for (const { path, seo, social } of pages) {
    expect((await page.goto(path))?.ok(), path).toBe(true);
    await expect(page).toHaveTitle(seo.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', seo.description);
    for (const field of ['title', 'description'] as const) {
      expect(social[field].trim(), path).not.toBe('');
      expect(social[field], path).not.toBe(seo[field]);
      await expect(page.locator(`meta[property="og:${field}"]`)).toHaveAttribute('content', social[field]);
      await expect(page.locator(`meta[name="twitter:${field}"]`)).toHaveAttribute('content', social[field]);
    }
  }
});

test('Compartir · vista previa, destinos y copia de la URL limpia en las siete páginas', async ({ page }, info) => {
  // Portapapeles aislado para que los dos proyectos no se sobrescriban.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { async writeText(value: string) { document.documentElement.dataset.copied = value; } },
    });
  });
  const pages = [
    { key: 'home', href: '/', name: siteConfig.name, image: siteConfig.defaultOgImage.src, label: 'Compartir Gomgora' },
    {
      key: 'compare', href: '/soluciones/', name: 'Gomgora · Comparador', image: comparisonOgImage.src,
      label: 'Compartir la comparativa de servicios',
    },
    ...Object.values(services).map(({ key, href, name }) => ({
      key, href, name, image: `/og/${key}.png`, label: `Compartir ${name}`,
    })),
  ] as const;
  for (const { key, href, name, image, label } of pages) {
    const url = new URL(href, siteConfig.url).href;
    const { title } = socialCopy[key];
    expect((await page.goto(`${href}?utm_source=prueba#inicio`))?.ok()).toBe(true);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url);
    const menu = page.locator('.share-menu');
    const trigger = menu.locator('summary');
    const whatsapp = menu.getByRole('link', { name: 'WhatsApp' });
    const email = menu.getByRole('link', { name: 'Correo electrónico' });
    const copy = menu.getByRole('button', { name: 'Copiar enlace' });
    await expect(trigger).toHaveAccessibleName(label);
    await expect(whatsapp).toBeHidden();
    await trigger.press('Enter');
    await expect(menu.locator('strong')).toHaveText(title);
    await expect(menu.locator('img')).toHaveAttribute('src', image);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', new URL(image, siteConfig.url).href);
    await menu.locator('img').evaluate(img => (img as HTMLImageElement).decode());
    await expect(whatsapp).toHaveAttribute('href', 'https://wa.me/?text=' + encodeURIComponent(title + '\n' + url));
    await expect(email).toHaveAttribute('href', 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(name + '\r\n' + url));
    await audit(page, info, 'compartir-' + key, '.share-menu');
    for (const option of [whatsapp, email, copy]) {
      await page.keyboard.press('Tab');
      await expect(option).toBeFocused();
    }
    await page.keyboard.press('Enter');
    await expect(menu.getByRole('button', { name: 'Enlace copiado' })).toBeVisible();
    await expect(menu.getByRole('status')).toHaveText('Enlace copiado');
    await expect(page.locator('html')).toHaveAttribute('data-copied', url);
    await page.keyboard.press('Escape');
    await expect(whatsapp).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(copy).toBeVisible();
    await page.locator(key === 'home' ? '.hero .location' : '.breadcrumbs-current').click();
    await expect(whatsapp).toBeHidden();
  }
});

test('Compartir · portapapeles bloqueado y salida con teclado', async ({ page }, info) => {
  await page.goto(services.territorio.href);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { async writeText() { throw new DOMException('Bloqueado', 'NotAllowedError'); } },
    });
  });
  const menu = page.locator('.share-menu');
  await menu.locator('summary').click();
  await menu.getByRole('button', { name: 'Copiar enlace' }).click();
  const field = menu.getByRole('textbox');
  await expect(field).toBeFocused();
  const url = new URL(services.territorio.href, siteConfig.url).href;
  await expect(field).toHaveValue(url);
  await expect(field).toHaveJSProperty('selectionStart', 0);
  await expect(field).toHaveJSProperty('selectionEnd', url.length);
  await expect(menu.getByText('Enlace copiado')).toHaveCount(0);
  await audit(page, info, 'compartir-manualmente', '.share-menu');
  await page.keyboard.press('Tab');
  await expect(field).toBeHidden();
  await expect(page.locator('.service-hero-cta a').first()).toBeFocused();
});

test('Imagen al compartir · Inicio, comparador, cinco servicios y Nosotros', async ({ page }) => {
  const cards = [
    { path: '/', src: siteConfig.defaultOgImage.src, alt: siteConfig.defaultOgImage.alt },
    { path: '/soluciones/', src: comparisonOgImage.src, alt: comparisonOgImage.alt },
    ...Object.values(services).map(service => ({
      path: service.href, src: `/og/${service.key}.png`, alt: service.seo.imageAlt,
    })),
    { path: '/gomgora/', src: null, alt: null },
  ];
  const images: Buffer[] = [];
  for (const { path, src, alt } of cards) {
    expect((await page.goto(path))?.ok(), path).toBe(true);
    const meta = (key: string) => page.locator(`meta[${key.startsWith('og:') ? 'property' : 'name'}="${key}"]`);
    const url = new URL((await meta('og:image').getAttribute('content'))!);
    expect(url.origin).toBe(siteConfig.url);
    await expect(meta('twitter:card')).toHaveAttribute('content', 'summary_large_image');
    await expect(meta('twitter:image')).toHaveAttribute('content', url.href);
    const description = alt ?? await page.locator('.poster img').getAttribute('alt');
    expect(description).toBeTruthy();
    await expect(meta('og:image:alt')).toHaveAttribute('content', description!);
    await expect(meta('twitter:image:alt')).toHaveAttribute('content', description!);

    // Leer el recurso del build local sin solicitar la URL pública.
    const asset = url.pathname + url.search;
    if (src) expect(asset, path).toBe(src);
    const response = await page.request.get(asset);
    expect(response.ok(), asset).toBe(true);
    const bytes = await response.body();
    expect(images.some(image => image.equals(bytes)), `Imagen repetida en ${path}`).toBe(false);
    images.push(bytes);
    const mime = response.headers()['content-type'].split(';')[0];
    expect(mime).toBe(path === '/gomgora/' ? 'image/webp' : 'image/png');
    await expect(meta('og:image:type')).toHaveAttribute('content', mime);
    const size = await page.evaluate(async src => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return { width: image.naturalWidth, height: image.naturalHeight };
    }, asset);
    if (path !== '/gomgora/') expect(size).toEqual({ width: 1200, height: 630 });
    await expect(meta('og:image:width')).toHaveAttribute('content', String(size.width));
    await expect(meta('og:image:height')).toHaveAttribute('content', String(size.height));
  }
});

test('Marca · logotipo, guiño único, movimiento reducido y favicon', async ({ page }, info) => {
  await page.goto('/gomgora/');
  const header = page.locator('#site-header .site-logo');
  const footer = page.locator('#pie .logo');
  const screen = header.locator('.screen');
  const eye = header.locator('.eye');
  const wink = header.locator('.wink');
  const wordmark = header.locator('.wordmark');
  await expect(header).toHaveAccessibleName('Gomgora - Inicio');
  await expect(footer).toHaveAccessibleName('Gomgora, volver al inicio');
  await expect(footer.locator('.gomgora-logo.inverse')).toBeVisible();
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', siteConfig.touchIcon);
  for (const asset of [siteConfig.favicon, '/favicon.ico', siteConfig.touchIcon, siteConfig.logo]) {
    const response = await page.request.get(asset);
    expect(response.ok(), asset).toBe(true);
    expect(response.headers()['content-type'], asset).toMatch(/^image\//);
  }

  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(header).toBeFocused();
  await expect(wink).toHaveCSS('animation-name', 'none');
  await expect(screen).toHaveCSS('transform', 'none');
  const nameAtRest = await wordmark.screenshot();
  await page.keyboard.press('Tab');

  // Pausar el gesto permite verificar el guiño sin depender de la velocidad del navegador.
  await page.addStyleTag({ content: '.gomgora-logo * { animation-play-state: paused !important }' });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.keyboard.press('Shift+Tab');
  await expect(header).toBeFocused();
  const timing = await header.evaluate(link => link.getAnimations({ subtree: true }).map(animation => {
    animation.currentTime = 175;
    const timing = animation.effect!.getTiming();
    return [timing.duration, timing.iterations];
  }));
  expect(timing).toEqual([[350, 1], [350, 1], [350, 1]]);
  await expect(screen).not.toHaveCSS('transform', 'none');
  await expect(eye).toHaveCSS('opacity', '0');
  await expect(wink).toHaveCSS('opacity', '1');
  expect((await wordmark.screenshot()).equals(nameAtRest), 'El nombre se mantiene nítido durante el guiño').toBe(true);
  await audit(page, info, 'marca-guino', '#site-header');
  await header.evaluate(link => link.getAnimations({ subtree: true }).forEach(animation => animation.finish()));
  await expect(eye).toHaveCSS('opacity', '1');
  await expect(wink).toHaveCSS('opacity', '0');
  await expect(screen).toHaveCSS('transform', 'none');

  await page.keyboard.press('Tab');
  if (info.project.name === '1440') {
    await header.hover();
    await expect(wink).not.toHaveCSS('animation-name', 'none');
  }
  await footer.focus();
  await expect(footer.locator('.wink')).toHaveCSS('animation-name', 'none');
  await footer.press('Enter');
  await expect(page).toHaveURL('/');
  await expect(header).toHaveAttribute('aria-current', 'page');
});

test('Pie de página · contacto, cinco servicios y vuelta al inicio con teclado', async ({ page }, info) => {
  expect((await page.goto('/#pie'))?.ok()).toBe(true);
  const footer = page.getByRole('contentinfo');
  await page.evaluate(() => document.fonts.ready);
  await footer.locator('.postcard img').evaluate(image => (image as HTMLImageElement).decode());
  const hrefs = (selector: string) => footer.locator(selector).evaluateAll(links => links.map(link => link.getAttribute('href')));
  expect(await hrefs('.contact-links a')).toEqual([
    'mailto:' + siteConfig.email,
    'tel:' + siteConfig.phones[0].replace(/\s/g, ''),
    'https://wa.me/' + siteConfig.whatsapp,
  ]);
  expect(await hrefs('.social a')).toEqual([siteConfig.social.instagram, siteConfig.social.linkedin]);
  expect(await hrefs('.agency a')).toEqual(navigation.agency.map(item => item.href));
  expect(await hrefs('.legal a')).toEqual(navigation.legal.map(item => item.href));
  const links = footer.locator('.services a');
  await expect(links).toHaveCount(5);
  for (const [index, service] of Object.values(services).entries()) {
    await expect(links.nth(index)).toHaveAttribute('href', service.href);
    await expect(links.nth(index)).toHaveAccessibleName(service.descriptor + ' ' + service.name);
    await expect(links.nth(index).locator('.art svg')).toBeVisible();
  }
  await audit(page, info, 'pie-inicio', '#pie');
  await links.first().press('Enter');
  await expect(page).toHaveURL(services.impulso.href);
  await expect(links.first()).toHaveAttribute('aria-current', 'page');
  await links.first().scrollIntoViewIfNeeded();
  await audit(page, info, 'pie-servicio-activo', '#pie');
  const contact = footer.getByRole('link', { name: 'Contacto', exact: true });
  await contact.press('Enter');
  await expect(page).toHaveURL('/contacto/');
  await expect(contact).toHaveAttribute('aria-current', 'page');
  const up = footer.getByRole('link', { name: 'Volver arriba' });
  await up.scrollIntoViewIfNeeded();
  await up.press('Enter');
  await expect(page).toHaveURL('/contacto/#arriba');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
});

test('Cabecera · cinco fichas, teclado, comparativa y demos', async ({ page }, info) => {
  const mobile = info.project.name === '375';
  const header = page.locator('#site-header');
  const trigger = header.locator('summary');
  const menu = header.locator('#service-menu');
  const cards = menu.locator('.dropdown-link');
  expect((await page.goto('/'))?.ok()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  await expect(trigger).toHaveAccessibleName(mobile ? 'Menú' : 'Servicios');
  await expect(menu).toBeHidden();
  await trigger.press('Space');
  await expect(menu).toBeVisible();
  await expect(cards).toHaveCount(5);
  for (const [index, service] of Object.values(services).entries()) {
    const link = cards.nth(index);
    await expect(link).toHaveAttribute('href', service.href);
    await expect(link).toHaveAccessibleName(service.descriptor + ' ' + service.name);
    await expect(link.locator('.art svg')).toBeInViewport({ ratio: 1 });
  }
  await expect(header.locator('.whatsapp-button')).toHaveAttribute('href', 'https://wa.me/' + siteConfig.whatsapp);
  await expect(header.locator('.budget:visible')).toHaveAttribute('href', '/contacto/');
  await trigger.press('ArrowDown');
  await expect(cards.first()).toBeFocused();
  const original = page.viewportSize()!;
  await page.setViewportSize({ width: mobile ? 1024 : 359, height: 640 });
  await expect(trigger).toHaveAccessibleName(mobile ? 'Servicios' : 'Cerrar');
  await expect(cards.first()).toBeFocused();
  await expect(cards.first()).toBeInViewport();
  await page.setViewportSize(original);
  await expect(trigger).toHaveAccessibleName(mobile ? 'Cerrar' : 'Servicios');
  await expect(cards.first()).toBeFocused();
  await page.keyboard.press(mobile ? 'ArrowUp' : 'ArrowLeft');
  await expect(cards.last()).toBeFocused();
  await page.keyboard.press(mobile ? 'ArrowDown' : 'ArrowRight');
  await expect(cards.first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(services.impulso.href);
  await expect(menu).toBeHidden();
  await trigger.click();
  await expect(cards.first()).toHaveAttribute('aria-current', 'page');
  await expect(menu.locator('[aria-current=page]')).toHaveCount(1);
  await audit(page, info, 'cabecera-ficha-activa', '#site-header');
  await menu.locator('.compare-link').click();
  await expect(page).toHaveURL('/soluciones/');
  await trigger.press('Enter');
  const compare = menu.locator('.compare-link');
  await expect(compare).toHaveAttribute('aria-current', 'page');
  if (mobile) {
    await page.keyboard.press('Shift+Tab');
    await expect(menu.locator('.budget')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(trigger).toBeFocused();
  } else {
    await compare.press('Tab');
    await expect(header.getByRole('link', { name: 'Método' })).toBeFocused();
    await expect(menu).toBeHidden();
    await trigger.click();
  }
  await page.mouse.click(10, 880);
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL('/soluciones/');
  await trigger.click();
  await menu.locator('.demos-link').click();
  await expect(page).toHaveURL('/#servicios');
  await expect(page.locator('#services-title')).toBeInViewport();
  await trigger.click();
  await menu.locator('.demos-link').click();
  await expect(menu).toBeHidden();
  await expect(page.locator('#services-title')).toBeInViewport();
});

test.describe('Navegación sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('Blog · lectura y ejemplo sin JavaScript', async ({ page }) => {
    await page.goto('/blog/');
    await expect(page.locator('[data-filters]')).toBeHidden();
    await expect(page.locator('a[href^="/blog/"]:visible').and(page.locator('main a'))).toHaveCount(publishedArticles.length);
    await page.locator('.feature').click();
    await page.getByRole('radio', { name: 'Por servicio' }).check();
    await expect(page.locator('.case.service')).toBeVisible();
    await page.locator('.prose summary').nth(1).press('Enter');
    await expect(page.locator('.prose details[open]')).toContainText('categoría principal');
    await expect(page.locator('.sheet')).toHaveAttribute('href', '/recursos/prueba-google-maps.pdf');
    await page.locator('.tools > a').click();
    await expect(page).toHaveURL('/blog/');
  });
  test('Blog · probar la primera visita sin JavaScript', async ({ page }) => {
    await page.goto('/blog/web-para-abrir-un-negocio/');
    const demo = page.getByRole('region', { name: 'La primera visita' });
    for (const label of [/Plazas/, /Visita/, /Clase/]) await demo.getByRole('checkbox', { name: label }).check();
    await expect(demo.locator('.complete')).toBeVisible();
    await demo.locator('summary').press('Enter');
    await expect(demo.getByText('Ejemplo de consulta')).toBeVisible();
    await demo.getByRole('checkbox', { name: /Visita/ }).uncheck();
    await expect(demo.locator('.answer .improved.request p').first()).toContainText('este sábado');
    await expect(demo.locator('.missing-visit')).toBeVisible();
    await demo.locator('summary').press('Space');
    await expect(demo.locator('.answer')).toBeHidden();
  });

  test('Blog · leer las dos vías y corregir el pedido sin JavaScript', async ({ page }) => {
    await page.goto('/blog/whatsapp-o-tienda-online/');
    const demo = page.getByRole('region', { name: 'Un pedido, dos caminos' });
    await expect(demo.getByRole('button')).toHaveCount(0);
    await expect(demo.locator('input:visible')).toHaveCount(0);
    for (const summary of await demo.locator('summary').all()) await summary.press('Enter');
    await expect(demo.locator('details[open]')).toHaveCount(4);
    await expect(demo.getByText(/tacha la recogida/)).toBeVisible();
    await expect(demo.getByText(/Multiplica los pedidos/)).toBeVisible();
  });

  test('Compartir · Inicio y comparador sin JavaScript', async ({ page }) => {
    for (const path of ['/', '/soluciones/']) {
      await page.goto(path);
      const menu = page.locator('.share-menu');
      await menu.locator('summary').press('Enter');
      await expect(menu.getByRole('link')).toHaveCount(2);
      await expect(menu.getByRole('textbox')).toHaveValue(new URL(path, siteConfig.url).href);
      await expect(menu.locator('button')).toBeHidden();
    }
  });
  test('Inicio · accesos y selector de servicios sin JavaScript', async ({ page }) => {
    expect((await page.goto('/'))?.ok()).toBe(true);
    await page.locator('.hero a[href="#servicios"]').press('Enter');
    await expect(page.locator('#services-title')).toBeInViewport();
    for (const [index, service] of Object.values(services).entries()) {
      await page.locator('[name=muestra]').nth(index).check();
      await expect(page.locator('.demo:visible')).toHaveAttribute('data-demo', service.key);
      await expect(page.locator('#servicios article:visible .btn')).toHaveAttribute('href', service.href);
    }
    await page.locator('.chooser a').nth(1).press('Enter');
    await expect(page).toHaveURL(services.escala.href);
  });
  test('Error 404 · acceso a los servicios sin JavaScript', async ({ page }) => {
    expect((await page.goto(missingPath))?.status()).toBe(404);
    await expect(page.locator('main .folder')).toHaveCount(5);
    await page.getByRole('main').getByRole('link', { name: navigation.services.compare.label }).press('Enter');
    await expect(page).toHaveURL(navigation.services.compare.href);
  });
  test('Recursos · guías y casillas sin JavaScript', async ({ page }) => {
    await page.goto('/recursos/#tienda');
    const guide = page.locator('.guide:visible');
    await expect(guide).toHaveId('tienda');
    await expect(guide.locator('[data-print]')).toBeHidden();
    await guide.getByRole('checkbox').first().check();
    await expect(guide.getByRole('checkbox').first()).toBeChecked();
    await expect(guide.locator('.stamp')).toBeHidden();
    for (const task of await guide.getByRole('checkbox').all()) await task.check();
    await expect(guide.locator('.stamp')).toBeVisible();
    await guide.locator('.guide-head a').press('Enter');
    await page.locator('.book').last().press('Enter');
    await expect(guide).toHaveId('video');
    await expect(guide.locator('.learn')).toHaveAttribute('href', services.escena.href);
  });
  test('Documentos legales · índice y lectura sin JavaScript', async ({ page }) => {
    for (const doc of navigation.legal) {
      await page.goto(doc.href);
      const link = page.locator('#sections a').last();
      await expect(link).toBeVisible();
      await link.press('Enter');
      await expect(page.locator('article h2').last()).toBeInViewport();
    }
  });
  test('Fichas · tareas, proceso y preguntas sin JavaScript', async ({ page }) => {
    const service = services.escena;
    await page.goto(service.href);
    const share = page.locator('.share-menu');
    await share.locator('summary').press('Enter');
    await expect(share.getByRole('link')).toHaveCount(2);
    await expect(share.getByRole('textbox')).toHaveValue(new URL(service.href, siteConfig.url).href);
    await expect(share.locator('button')).toBeHidden();
    await share.locator('summary').press('Enter');
    await page.locator('.service-hero-cta a').first().press('Enter');
    await expect(page.locator('#que-incluye h2')).toBeInViewport();
    await page.locator('.scope summary').press('Enter');
    await expect(page.locator('.scope li:visible')).toHaveCount(service.highlights.length);
    await page.locator('#proceso input').last().check();
    await expect(page.locator('.scene:visible h3')).toHaveText(service.phases.at(-1)!.title);
    await page.locator('.faq-summary').first().press('Enter');
    await expect(page.locator('.faq-answer').first()).toBeVisible();
    await page.locator('.connections a').first().press('Enter');
    await expect(page).toHaveURL(services.pulso.href);
  });

  test('Comparativa · criterios y ejemplos sin JavaScript', async ({ page }, info) => {
    await page.goto('/soluciones/');
    await expect(page.locator('#comparar-dos select:visible')).toHaveCount(0);
    await expect(page.locator('#examples article:visible')).toHaveCount(5);
    if (info.project.name === '375') await page.getByRole('radio', { name: 'Duración' }).check();
    await expect(page.locator('#comparativa .timing:visible')).toHaveCount(5);
    await page.locator('#comparativa .row a').last().press('Enter');
    await expect(page).toHaveURL(services.escena.href);
  });

  test('Cabecera · apertura nativa y acceso a los servicios', async ({ page }) => {
    await page.goto('/contacto/');
    await page.locator('#site-header summary').press('Enter');
    const cards = page.locator('#service-menu .dropdown-link');
    await expect(cards).toHaveCount(5);
    await cards.last().press('Enter');
    await expect(page).toHaveURL(services.escena.href);
    await expect(page.locator('h1')).toContainText(services.escena.descriptor);
  });
});

test('Mirada del ordenador · foco en los prismáticos y la lupa', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/soluciones/');
  await page.locator('.jump').press('Enter');
  // El foco inmediato puede interrumpir el desplazamiento antes de que se muevan los prismáticos.
  await expect(page.locator('.pair-art svg')).toBeInViewport();
  const eyes = page.locator('.pair-art .pupil').first();
  const gazeX = () => eyes.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41);
  const choices = page.locator('.pickers select');
  await choices.first().focus();
  await expect.poll(gazeX).toBeLessThan(0);
  await page.keyboard.press('Tab');
  await expect(choices.last()).toBeFocused();
  await expect.poll(gazeX).toBeGreaterThan(0);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('.binoculars svg')).toBeInViewport();
  await expect(page.locator('.pair-art svg')).toHaveCount(0);

  await page.goto(missingPath);
  const pupils = page.locator('.search-art .pupils');
  await page.locator('main .folder').last().focus();
  await expect.poll(() => pupils.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41)).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(pupils).toHaveCSS('transform', 'none');
});

test('Comparativa · cinco servicios, diez parejas y presupuesto del servicio elegido', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  expect((await page.goto('/soluciones/'))?.ok()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  const entries = Object.values(services);
  const rows = page.locator('#comparativa .row');
  await expect(page.locator('.binoculars svg')).toBeInViewport();
  await expect(page.locator('.binoculars .pupil').first()).toHaveCSS('transform', 'none');
  await expect(rows).toHaveCount(5);
  for (const [i, service] of entries.entries()) {
    const row = rows.nth(i);
    await expect(row).toBeInViewport({ ratio: 1 });
    await expect(row.getByRole('link')).toHaveAttribute('href', service.href);
    await expect(row.getByRole('link')).toHaveAccessibleName(new RegExp(service.shortName));
    await expect(row.locator('.drawing svg')).toBeVisible();
    await expect(row.locator('.goal')).toBeVisible();
    await expect(row.locator('.timing strong')).toHaveText(service.duration);
    expect(await row.evaluate(el => {
      const { left, right, top, height } = el.getBoundingClientRect();
      return [left + 24, (left + right) / 2, right - 24].every(x =>
        document.elementFromPoint(x, top + height / 2)?.closest('a') === el.querySelector('a'));
    })).toBe(true);
  }
  if (info.project.name === '375') {
    await expect(rows.locator('.includes:visible')).toHaveCount(0);
    await page.getByRole('radio', { name: 'Objetivo' }).press('ArrowRight');
    await expect(rows.locator('.includes:visible')).toHaveCount(5);
    await expect(rows.locator('.goal:visible')).toHaveCount(0);
    await audit(page, info, 'comparativa-entregas', '#comparativa');
    await page.getByRole('radio', { name: 'Qué incluye' }).press('ArrowRight');
    await expect(rows.locator('.includes:visible')).toHaveCount(0);
    await audit(page, info, 'comparativa-duracion', '#comparativa');
  } else {
    await expect(rows.locator('.includes:visible')).toHaveCount(5);
  }
  await expect(rows.locator('.timing:visible')).toHaveCount(5);
  await expect(rows.nth(1).locator('.timing')).toContainText('tras abrir la tienda');
  await page.getByRole('link', { name: '¿Dudas entre dos?' }).press('Enter');
  await expect(page).toHaveURL('/soluciones/#comparar-dos');
  const left = page.getByRole('combobox', { name: 'Primer servicio' });
  const right = page.getByRole('combobox', { name: 'Segundo servicio' });
  await expect(left).toBeInViewport();
  const glasses = page.locator('.pair-art svg');
  await expect(glasses).toBeInViewport();
  await expect(page.locator('.binoculars svg')).toHaveCount(0);
  await audit(page, info, 'comparativa-web-tienda', '#comparar-dos');
  const examples = page.locator('#examples article:visible');
  const tip = page.locator('#advice [data-pair]:visible');
  const advice = new Set<string>();
  for (const [i, first] of entries.entries()) {
    for (const second of entries.slice(i + 1)) {
      await left.selectOption(first.key);
      await right.selectOption(second.key);
      await expect(left.locator('option:disabled')).toHaveAttribute('value', second.key);
      await expect(right.locator('option:disabled')).toHaveAttribute('value', first.key);
      await expect(examples).toHaveCount(2);
      const colors = await glasses.evaluate(svg => ['--left-lens', '--right-lens'].map(name =>
        getComputedStyle(svg).getPropertyValue(name).trim()));
      expect(colors).toEqual([first.colorHex, second.colorHex]);
      for (const [index, service] of [first, second].entries()) {
        const sample = examples.nth(index);
        await expect(sample).toHaveAttribute('data-sample', service.key);
        await expect(sample.locator('.example-link')).toHaveAttribute('href', service.href);
        await expect(sample.locator('.quote')).toHaveAttribute('href', '/contacto/?solucion=' + service.key);
        await sample.locator('img').evaluate(image => (image as HTMLImageElement).decode());
      }
      await expect(tip).toHaveAttribute('data-pair', first.key + ' ' + second.key);
      advice.add(await tip.innerText());
    }
  }
  expect(advice.size).toBe(10);
  await right.selectOption('impulso');
  await left.selectOption('escena');
  await expect(examples.first()).toHaveAttribute('data-sample', 'escena');
  await expect(tip).toHaveAttribute('data-pair', 'impulso escena');
  await audit(page, info, 'comparativa-pareja', '#comparar-dos');
  await examples.first().locator('.quote').press('Enter');
  await expect(page).toHaveURL('/contacto/?solucion=escena');
  await expect(page.locator('[name=solucion]:checked')).toHaveValue('escena');
  await expect(page.locator('[data-questions]:visible')).toHaveAttribute('data-questions', 'escena');
  expect(errors).toEqual([]);
});

test('Servicios, menú, preguntas y contacto', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const scan = (label: string) => audit(page, info, label);
  const open = async (path: string) => {
    expect((await page.goto(path))?.ok()).toBe(true);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel=canonical]')).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  };
  await open('/');
  await page.setContent('<button></button>');
  expect((await new AxeBuilder({ page }).analyze()).violations.some(v => v.id === 'button-name')).toBe(true);
  await open('/');
  await page.screenshot({ path: info.outputPath('inicio.png') });
  await scan('inicio');
  const mobile = info.project.name === '375';
  const trigger = page.locator('.site-menu-toggle');
  const contactLink = page.locator('header nav').getByRole('link', { name: 'Contacto', exact: true });
  await trigger.press('Enter');
  if (mobile) await expect(trigger).toHaveAccessibleName('Cerrar');
  await expect(page.locator('.dropdown-link').first()).toBeVisible();
  await scan('menu');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  if (mobile) await trigger.press('Enter');
  await expect(contactLink).toHaveCount(1);
  await expect(contactLink).toHaveAttribute('href', '/contacto/');
  await contactLink.press('Enter');
  await expect(page).toHaveURL(/\/contacto\/$/);
  await expect(page.locator('#service-menu')).toBeHidden();
  await expect(page.locator('#contacto-directo .location')).toHaveText('Alcalá de Guadaíra, Sevilla');
  await expect(page.locator('.site-footer-address')).toHaveText('Alcalá de Guadaíra, Sevilla');
  if (mobile) await trigger.press('Enter');
  await expect(contactLink).toHaveAttribute('aria-current', 'page');
  await audit(page, info, 'contacto-menu-activo', '#site-header');
  await open('/');
  await page.locator('.actions .btn').click();
  await expect(page).toHaveURL(/#servicios$/);
  await expect(page.locator('#servicios article')).toHaveCount(5);
  await page.locator('.faq-summary').first().press('Enter');
  await expect(page.locator('.faq-answer').first()).toBeVisible();
  await scan('preguntas');
  const links = await page.locator('.chooser a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
  expect(links).toEqual(Object.values(services).map(s => s.href));
  await open('/soluciones/');
  await scan('comparativa');
  for (const service of Object.values(services)) {
    await open(service.href);
    await expect(page.locator('h1')).toContainText(service.descriptor);
    await expect(page.locator('.demo')).toHaveAttribute('data-demo', service.key);
    await page.locator('.service-hero-cta a').first().click();
    await expect(page.locator('#que-incluye h2')).toBeInViewport();
    await page.locator('.faq-summary').first().press('Enter');
    await scan(service.key);
    await page.locator('.service-hero-cta a[href*="contacto"]').click();
    await expect(page.locator('[name=solucion]:checked')).toHaveValue(service.key);
    await expect(page.locator('[data-questions]:visible')).toHaveAttribute('data-questions', service.key);
  }
  await open('/contacto/?solucion=desconocido');
  await expect(page.locator('[name=solucion]:checked')).toHaveCount(0);
  await expect(page.locator('[data-questions]:visible')).toHaveAttribute('data-questions', 'no_definido');
  await scan('contacto');
  await page.locator('#contact-submit').click();
  await expect(page.locator('#form-status')).toContainText('obligatorios');
  await expect(page.locator('[name=solucion]').first()).toBeFocused();
  await expect(page.locator('#error-service')).toContainText('Elige un servicio');
  await scan('validacion');
  expect(errors).toEqual([]);
});

test('Fichas · entregas, ejemplos por fase, servicios relacionados y enlaces de contacto', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const service of Object.values(services)) {
    expect((await page.goto(service.href))?.ok()).toBe(true);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('h1')).toHaveText(service.descriptor + '.');
    await expect(page.locator('.breadcrumbs [aria-current]')).toHaveText(service.name);
    await expect(page.locator('.breadcrumbs a').last()).toHaveAttribute('href', '/soluciones/');
    await expect(page.locator('.offer > li')).toHaveCount(3);
    await expect(page.locator('.offer > li > svg')).toHaveCount(3);
    await expect(page.locator('.offer h3')).toHaveText(service.deliverables.map(item => item.title));
    await expect(page.locator('.scope > p')).toHaveText(service.scope);
    const scope = page.locator('.scope summary');
    await scope.press('Enter');
    await expect(page.locator('.scope li:visible')).toHaveText(service.highlights);
    const steps = page.locator('#proceso input');
    const scene = page.locator('#proceso article:visible');
    await expect(steps).toHaveCount(service.phases.length);
    await steps.first().scrollIntoViewIfNeeded();
    const start = await steps.first().evaluate(input => input.getBoundingClientRect().top + scrollY);
    for (const [index, phase] of service.phases.entries()) {
      if (index) await steps.nth(index - 1).press('ArrowRight');
      await expect(steps.nth(index)).toBeChecked();
      await expect(scene).toHaveCount(1);
      await expect(scene.locator('h3')).toHaveText(phase.title);
      await expect(scene.locator('figcaption p')).toHaveText(phase.example);
      await expect(scene.locator('img')).toHaveAttribute('src', '/demos/' + phase.photo + '.webp');
      const photo = scene.locator('img');
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await photo.evaluate(img => (img as HTMLImageElement).decode());
      const current = await steps.first().evaluate(input => input.getBoundingClientRect().top + scrollY);
      expect(Math.abs(current - start)).toBeLessThan(1);
    }
    await audit(page, info, 'ficha-' + service.key, '#que-incluye, #proceso');
    await scope.press('Space');
    await expect(page.locator('.scope ul')).toBeHidden();
    await expect(page.locator('.connection')).toHaveCount(service.related.length);
    for (const [index, item] of service.related.entries()) {
      const link = page.locator('.connection').nth(index);
      expect(item.key).not.toBe(service.key);
      await expect(link).toHaveAttribute('href', services[item.key].href);
      await expect(link).toContainText(item.reason);
    }
    await expect(page.locator('#faq .faq-summary')).toHaveCount(service.faqs.length);
    const quotes = page.locator('.detail a[href^="/contacto/"]');
    await expect(quotes).toHaveCount(3);
    for (const link of await quotes.all()) {
      await expect(link).toHaveAttribute('href', '/contacto/?solucion=' + service.key);
    }
  }
  expect(errors).toEqual([]);
});

test('Anchos intermedios y enlaces', async ({ page }, info) => {
  test.skip(info.project.name === '375');
  const documents = navigation.legal.map(doc => doc.href);
  for (const path of ['/', '/soluciones/', '/contacto/', '/metodo/', '/gomgora/', '/recursos/#google', missingPath, ...documents, ...Object.values(services).map(s => s.href)]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', siteConfig.favicon);
    await expect(page.locator('a[href="/"] > .gomgora-logo')).toHaveCount(2);
    const service = path.startsWith('/soluciones/') && path !== '/soluciones/';
    const hasShareMenu = service || path === '/' || path === '/soluciones/';
    await expect(page.locator('.share-menu')).toHaveCount(hasShareMenu ? 1 : 0);
    if (!hasShareMenu) {
      const title = await page.title();
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
      await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', title);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description!);
      await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', description!);
    }
    if (path !== '/gomgora/' && path !== '/soluciones/' && !service) {
      const imageUrl = new URL(siteConfig.defaultOgImage.src, siteConfig.url).href;
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', imageUrl);
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', imageUrl);
    }
    const legal = documents.some(href => href === path);
    const widths = [320, 375, 768, 1024, 1280, 1440];
    if (path === '/') widths.push(359, 360, 420, 421, 539, 540, 590, 640, 650, 699, 700, 719, 720, 759, 760, 919, 920, 989, 990, 1023);
    if (path === '/soluciones/') widths.push(359, 360, 374, 479, 480, 499, 500, 550, 620, 899, 900, 1119, 1120);
    if (path.startsWith('/recursos/')) widths.push(519, 520, 680, 919, 920);
    if (path === missingPath) widths.push(359, 360, 539, 540, 719, 720, 899, 900);
    if (service || legal) widths.push(680, 820, 919, 920);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 850 });
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path + width).toBeLessThanOrEqual(0);
      if (path === '/' && width >= 540 && width < 760) {
        const heading = await page.locator('#hero-title').boundingBox();
        const art = await page.locator('.hero .drawing').boundingBox();
        expect(art!.x).toBeGreaterThanOrEqual(heading!.x + heading!.width);
        expect(art!.y).toBeLessThan(heading!.y + heading!.height);
      }
      if (hasShareMenu) {
        const toggle = page.locator('.share-menu summary');
        await toggle.click();
        await expect(page.locator('.share-panel')).toBeInViewport({ ratio: 1 });
        if (path === '/' && width >= 1024) {
          const eyes = await page.locator('.hero .eyes').boundingBox();
          const panel = await page.locator('.share-panel').boundingBox();
          expect.soft(eyes!.x + eyes!.width, 'Ojos del ordenador a ' + width).toBeLessThan(panel!.x);
        }
        const shortTargets = await page.locator('.share-menu :is(summary, a, button)').evaluateAll(elements =>
          elements.filter(el => {
            const box = el.getBoundingClientRect();
            return box.height < 44 || box.width < 44;
          }).map(el => el.textContent?.trim()));
        expect.soft(shortTargets, path + ' · Compartir a ' + width).toEqual([]);
        if (path !== '/') expect.soft(await page.locator('.breadcrumbs').evaluate(nav => nav.clientHeight), path + ' · ' + width).toBeLessThanOrEqual(44);
        await toggle.click();
      }
      if (path.startsWith('/recursos/') || path === missingPath || path === '/') {
        const small = await page.locator('main :is(a, button, label):visible').evaluateAll(elements => elements.filter(el => {
          const box = el.getBoundingClientRect();
          return box.width < 43.9 || box.height < 43.9 || box.left < 0 || box.right > innerWidth;
        }).map(el => el.textContent?.trim()));
        expect.soft(small, path + ' a ' + width + ' px').toEqual([]);
      }
      if (service || legal) {
        const issues = await page.locator(legal ? '.legal-page' : '.detail').evaluate(root => {
          const visible = Array.from(root.querySelectorAll('a, input, select, summary, button')).filter(el => el.getClientRects().length);
          const small = visible.filter(el => {
            const box = el.getBoundingClientRect();
            return box.width < 43.9 || box.height < 43.9 || box.left < 0 || box.right > innerWidth;
          }).map(el => el.outerHTML.slice(0, 90));
          const heading = root.querySelector('h1')!;
          if (heading.scrollWidth > heading.clientWidth + 1) small.push('Titular fuera de su columna');
          return small;
        });
        expect.soft(issues, path + ' · ' + width + ' px').toEqual([]);
      }
      if (path === '/soluciones/') {
        const issues = await page.locator('#comparativa, #comparar-dos').evaluateAll(sections =>
          sections.flatMap(section => Array.from(section.querySelectorAll('a, input, select')).filter(el => {
            // Los enlaces de título extienden el área táctil a la fila o ilustración completa.
            const box = (el.closest('.row, .preview') ?? el).getBoundingClientRect();
            return box.width && (box.width < 44 || box.height < 44 || box.left < 0 || box.right > innerWidth);
          }).map(el => el.outerHTML.slice(0, 75))));
        expect.soft(issues, 'Controles de la comparativa a ' + width + ' px').toEqual([]);
      }
      if (path === '/') {
        const servicesMenu = page.locator('.dropdown summary');
        await servicesMenu.press('Enter');
        await expect(page.locator('.dropdown-panel')).toBeInViewport({ ratio: 1 });
        const issues = await page.locator('#site-header').evaluate(header => {
          const controls = Array.from(header.querySelectorAll('a, summary')).filter(el => el.getClientRects().length);
          const problems: string[] = [];
          for (const control of controls) {
            const box = control.getBoundingClientRect();
            if (box.width < 44 || box.height < 44 || box.left < 0 || box.right > innerWidth) problems.push(control.className);
            if (controls.some(other => {
              const rect = other.getBoundingClientRect();
              return other !== control && rect.left < box.right && box.left < rect.right && rect.top < box.bottom && box.top < rect.bottom;
            })) problems.push('Solapamiento en ' + control.className);
          }
          return problems;
        });
        expect.soft(issues, 'Cabecera a ' + width + ' px').toEqual([]);
        await servicesMenu.press('Escape');
      }
      if (path === '/contacto/') {
        const issues = await page.locator('#contact-form').evaluate(form => {
          const problems: string[] = [];
          const radios = Array.from(form.querySelectorAll<HTMLInputElement>('[name=solucion]'));
          for (const radio of radios) {
            radio.click();
            const box = radio.getBoundingClientRect();
            if (box.width < 44 || box.height < 44) problems.push(radio.value + ' pequeño');
            for (const other of radios) {
              const rect = other.getBoundingClientRect();
              if (other !== radio && rect.left < box.right && box.left < rect.right && rect.top < box.bottom && box.top < rect.bottom) {
                problems.push(radio.value + ' tapa ' + other.value);
              }
            }
            if (document.documentElement.scrollWidth > innerWidth) problems.push(radio.value + ' desborda');
          }
          return problems;
        });
        expect.soft(issues, 'Selector de contacto a ' + width + ' px').toEqual([]);
      }
      if (path === '/metodo/') {
        const positions = await page.evaluate(() => {
          const next = document.querySelector<HTMLElement>('.controls .next')!;
          return Array.from(document.querySelectorAll<HTMLInputElement>('[name=fase]'), input => {
            input.click();
            return Math.round(next.getBoundingClientRect().top + scrollY);
          });
        });
        expect.soft(new Set(positions).size, 'Posición del botón a ' + width + ' px').toBe(1);
      }
      if (path === '/') {
        const smallLinks = await page.locator('#pie a:visible').evaluateAll(links => links.filter(link => {
          const box = link.getBoundingClientRect();
          return box.height < 44 || box.width < 44 || box.left < 0 || box.right > innerWidth;
        }).map(link => link.textContent?.trim()));
        expect.soft(smallLinks, 'Enlaces del pie a ' + width + ' px').toEqual([]);
        const issues = await page.evaluate(() => {
          const problems: string[] = [];
          for (const service of document.querySelectorAll<HTMLInputElement>('[name=muestra]')) {
            service.click();
            const demo = [...document.querySelectorAll<HTMLElement>('.demo')].find(el => el.offsetWidth > 0)!;
            if (document.documentElement.scrollWidth > innerWidth) problems.push(demo.dataset.demo + ' desborda');
            for (const control of demo.querySelectorAll('button, input, select')) {
              const box = control.getBoundingClientRect();
              if (box.width && (box.width < 43.9 || box.height < 43.9)) {
                problems.push(demo.dataset.demo + ' · ' + (control.getAttribute('aria-label') || control.outerHTML.slice(0, 60)));
              }
            }
          }
          return problems;
        });
        expect.soft(issues, 'Controles de las cinco demos a ' + width + ' px').toEqual([]);
      }
    }
    const missing = await page.evaluate(() => Array.from(document.links).filter(a => a.hash && a.pathname === location.pathname && !document.getElementById(a.hash.slice(1))).map(a => a.hash));
    expect.soft(missing, path).toEqual([]);
  }
});

test('Taller ficticio · cinco experiencias interactivas', async ({ page }, info) => {
  test.setTimeout(240_000);
  page.setDefaultTimeout(15_000);
  const errors: string[] = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const movies: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (request.resourceType() === 'media') movies.push(request.url());
  });
  const switchTo = async (group: string, value: number) => {
    const radio = page.locator(`input[name="${group}"]`).nth(value);
    await radio.check();
    await expect(radio).toBeChecked();
  };
  const demo = page.locator('.demo:visible');
  const scanDemo = async (state: string) => {
    await expect(demo).toHaveCount(1);
    await audit(page, info, state, state === 'carrito' ? 'dialog' : '#servicios');
  };

  expect((await page.goto('/#servicios'))?.ok()).toBe(true);
  await expect(page.locator('#services-title')).toBeVisible();
  await expect(demo.locator('.pottery')).toBeVisible();
  await demo.getByRole('button', { name: 'Otra taza' }).click();
  await expect(demo.locator('.gallery img:visible')).toHaveAttribute('src', '/demos/taza-coral.webp');
  const sector = demo.getByRole('combobox');
  for (const [i, layout] of ['pottery', 'dining', 'building'].entries()) {
    await sector.selectOption(String(i));
    await switchTo('web', 0);
    await expect(demo.locator('.layout:visible')).toHaveCount(0);
    if (!i) await scanDemo('boceto');
    await switchTo('web', 1);
    await expect(demo.locator('.' + layout)).toBeVisible();
    await expect(demo.locator('.sketch')).toHaveCSS('clip-path', /inset\(0(px|%) 100%/);
    if (i === 2) {
      const title = await demo.locator('.building .mast').boundingBox();
      const photo = await demo.locator('.building img').boundingBox();
      expect(title!.x + title!.width).toBeLessThanOrEqual(photo!.x);
    }
    const desktop = await demo.locator('.browser').boundingBox();
    await switchTo('web', 2);
    await expect(demo.locator('.' + layout)).toBeVisible();
    expect((await demo.locator('.browser').boundingBox())!.width).toBeLessThan(desktop!.width);
    if (i === 0) await expect(demo.locator('.gallery img:visible')).toHaveAttribute('src', '/demos/taza-coral.webp');
    await scanDemo('vista móvil ' + layout);
  }

  await page.locator('[name=muestra]').first().press('ArrowRight');
  await expect(demo).toHaveAttribute('data-demo', 'escala');
  const zoom = demo.locator('.photos');
  await zoom.press('Enter');
  await expect(zoom).toHaveAttribute('aria-pressed', 'true');
  await switchTo('acabado', 1);
  await expect(zoom).toHaveAttribute('aria-pressed', 'false');
  await expect(zoom.locator('img:visible')).toHaveAttribute('src', '/demos/taza-coral.webp');
  await demo.getByRole('button', { name: 'Sumar una taza' }).click();
  await demo.locator('.add').click();
  const cart = page.getByRole('dialog');
  await expect(cart).toBeVisible();
  await expect(cart.getByRole('button', { name: 'Cerrar carrito' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(demo.locator('.add')).toBeFocused();
  await switchTo('acabado', 2);
  await demo.locator('.add').click();
  await expect(cart.locator('li:visible')).toHaveText(['Taza · Coral × 2', 'Taza · Bosque × 1']);
  await scanDemo('carrito');
  await cart.getByRole('button', { name: /Quitar.*Coral/ }).click();
  await expect(cart.locator('.total')).toHaveText('1 taza en el carrito');
  await cart.getByText('Seguir mirando').click();
  await demo.locator('.basket').click();
  await cart.getByText('Vaciar carrito').click();
  await expect(cart.locator('.total')).toContainText('vacío');
  await cart.getByRole('button', { name: 'Cerrar carrito' }).click();
  await expect(demo.locator('.basket')).toBeFocused();
  await scanDemo('tienda');

  await switchTo('muestra', 2);
  await expect(demo.locator('[name=calendario]')).toHaveCount(12);
  const post = demo.locator('.post:visible');
  await expect(post).toContainText('Foto');
  await switchTo('calendario', 1);
  await expect(post).toContainText('Carrusel');
  await post.getByRole('button', { name: 'Imagen siguiente' }).click();
  await expect(post.locator('img:visible')).toHaveAttribute('src', '/demos/pincel.webp');
  await expect(post).toContainText('2 / 3');
  await scanDemo('carrusel');
  await switchTo('calendario', 2);
  await expect(post).toContainText('Historia');
  await post.getByText('Rayas').click();
  await expect(post.getByText('Rayas')).toHaveAttribute('aria-pressed', 'true');
  await post.getByText('Ondas').click();
  await expect(post.getByText('Rayas')).toHaveAttribute('aria-pressed', 'false');
  await expect(post.getByText('Ondas')).toHaveAttribute('aria-pressed', 'true');
  await scanDemo('historia');
  await switchTo('calendario', 11);
  await expect(post).toContainText('26 feb.');

  await switchTo('muestra', 3);
  await switchTo('mapa', 0);
  await demo.getByText('Ver ficha').click();
  await expect(demo.locator('.result:visible')).toContainText('Recogida');
  await switchTo('foto-taller', 1);
  await expect(demo.locator('.showroom > img:visible')).toHaveAttribute('src', '/demos/interior.webp');
  await demo.getByText('Horario').click();
  await expect(demo.locator('#horario')).toContainText('Domingo');
  await scanDemo('horario');
  await demo.getByText('Llamar', { exact: true }).click();
  await expect(demo.locator('#horario')).toBeHidden();
  await expect(demo.locator('#llamada')).toBeVisible();
  await demo.getByRole('button', { name: 'Cómo llegar' }).click();
  await expect(demo.locator('.route')).toBeVisible();
  await scanDemo('ruta');

  await switchTo('muestra', 4);
  expect(movies).toHaveLength(0);
  for (const [i, file] of ['pieza', 'taller', 'avatar'].entries()) {
    const clip = demo.locator('video:visible');
    await expect(clip).toHaveAttribute('poster', '/demos/' + file + '-poster.webp');
    await expect(clip).toHaveJSProperty('paused', true);
    await demo.locator('.play:visible').click();
    await expect.poll(() => clip.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
    if (i === 0) {
      for (const variant of ['azul', 'coral']) {
        await demo.getByRole('combobox').selectOption(variant);
        await expect(clip).toHaveJSProperty('paused', true);
        await expect(clip).toHaveAttribute('poster', '/demos/' + variant + '-poster.webp');
        await demo.locator('.play:visible').click();
        await expect.poll(() => clip.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
      }
    }
    if (i < 2) await switchTo('anuncio', i + 1);
    else await switchTo('muestra', 0);
    await expect(page.locator('video').nth(i)).toHaveJSProperty('paused', true);
  }
  await switchTo('muestra', 4);
  await scanDemo('anuncio');
  expect(errors).toEqual([]);
});

test('Método y Nosotros · recorrido, principios y acceso a los servicios', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  const scan = (label: string) => audit(page, info, label);
  const shared = async (path: string) => {
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://gomgora.com' + path);
    await expect(page.locator('.site-nav-desktop [aria-current=page]')).toHaveAttribute('href', path);
    await expect(page.locator('.principles details[open]')).toHaveCount(1);
    await page.locator('.principles summary').last().press('Enter');
    await expect(page.locator('.principles details').last().locator('p')).toBeVisible();
    await expect(page.locator('.principles details[open]')).toHaveCount(1);
    await scan(path + ' acordeón abierto');
    await page.locator('.principles summary').last().press('Space');
    await expect(page.locator('.principles details[open]')).toHaveCount(0);
    const links = await page.locator('.directory li a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
    expect(links).toEqual(Object.values(services).map(s => s.href));
    await expect(page.locator('.directory .try')).toHaveAttribute('href', '/#servicios');
    await expect(page.locator('.cta-final a').first()).toHaveAttribute('href', '/contacto/');
  };

  expect((await page.goto('/gomgora/'))?.ok()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.poster img')).toBeVisible();
  await expect(page.locator('.poster .orange [data-expression="smile"]')).toBeVisible();
  expect(await page.locator('.poster img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await scan('nosotros');
  await page.locator('.actions a[href="#servicios"]').click();
  await expect(page.locator('#agency-services')).toBeInViewport();
  await shared('/gomgora/');
  await page.locator('.method-link').click();
  await expect(page).toHaveURL(/\/metodo\/$/);
  const title = page.locator('.step-copy h2:visible');
  const next = page.locator('.controls .next');
  const prev = page.locator('.controls .prev');
  const phases = page.getByRole('radio');
  await expect(phases).toHaveCount(homeMethod.length);
  await expect(prev).toBeDisabled();
  for (const [i, step] of homeMethod.entries()) {
    if (i === 1) await phases.first().press('ArrowRight');
    if (i > 1) await next.click();
    await expect(phases.nth(i)).toBeChecked();
    await expect(title).toHaveText(step.number + ' ' + step.title);
    await expect(page.locator('.chapter figure:visible')).toHaveCount(1);
    const expressions = page.locator('.chapter figure:visible [data-expression]');
    if (i === 0 || i === 4) {
      await expect(expressions).toHaveAttribute('data-expression', i === 0 ? 'curious' : 'happy');
    } else {
      await expect(expressions).toHaveCount(0);
    }
    await expect(page.locator('.chapter figcaption:visible')).toContainText('Ejemplo ficticio');
    await scan('método ' + step.number);
  }
  await next.press('Enter');
  await expect(phases.first()).toBeChecked();
  await phases.nth(1).check();
  await prev.press('Enter');
  await expect(prev).toBeDisabled();
  await expect(next).toBeFocused();
  await shared('/metodo/');
  await page.locator('.directory .try').click();
  await expect(page.locator('#services-title')).toBeInViewport();
  expect(errors).toEqual([]);
});

test('Contacto · selección, borradores y respuesta por un solo canal', async ({ page }, info) => {
  const submitted: Record<string, string>[] = [];
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  // La simulación solo admite esta URL ficticia del propio servidor de pruebas.
  await page.route('**/__test__/contacto', async route => {
    const req = route.request();
    expect(req.method()).toBe('POST');
    await expect(page.locator('#form-status')).toHaveAttribute('data-tone', 'loading');
    await expect(page.locator('.receipt')).toBeHidden();
    submitted.push(req.postDataJSON());
    const status = submitted.length === 1 ? 503 : 200;
    await route.fulfill({ status, json: { ok: status === 200 } });
  });

  await page.clock.install();
  expect((await page.goto('/contacto/'))?.ok()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  const form = page.locator('#contact-form');
  const status = page.locator('#form-status');
  const receipt = status.locator('.receipt');
  await expect(receipt).toBeHidden();
  const submit = page.locator('#contact-submit');
  const active = page.locator('[data-questions]:visible');
  const service = (key: string) => page.locator(`[name=solucion][value="${key}"]`);
  const scan = (name: string) => audit(page, info, 'contacto-' + name, '#contact-form');
  await expect(form).toBeVisible();
  await expect(form).toHaveAttribute('method', /post/i);
  await expect(form).toHaveAttribute('action', /.+/);
  await form.evaluate(el => el.setAttribute('action', '/__test__/contacto'));
  await expect(form.locator('.art svg')).toHaveCount(5);
  await expect(page.locator('.channels a[href^="tel:"]')).toHaveCount(2);
  const whatsappContact = page.locator('.channels a[href^="https://wa.me/"]');
  await expect(whatsappContact).toHaveAttribute('href', 'https://wa.me/34646753270');
  await expect(whatsappContact).toContainText('646 753 270');
  if (info.project.name === '375') {
    await page.getByRole('link', { name: 'Contacto directo', exact: true }).click();
    await expect(page.locator('#direct')).toBeInViewport();
  }

  const prompts = {
    impulso: ['¿Ya tienes una web?', '¿Qué esperas de la web?', 'estudio'],
    escala: ['¿Dónde vendes ahora?', '¿Qué necesita tu tienda?', 'cerámica'],
    pulso: ['¿Con qué frecuencia publicas?', '¿Qué quieres mejorar?', 'Instagram'],
    territorio: ['¿Apareces en Google Maps?', '¿Qué quieres conseguir?', 'floristería'],
    escena: ['¿Qué tipo de vídeo buscas?', '¿Dónde vas a usarlo?', 'lámpara'],
    no_definido: ['¿En qué punto estás?', '¿Qué quieres conseguir?', 'negocio'],
  };
  await service('impulso').focus();
  await page.keyboard.press('Space');
  for (const [key, [question, goal, example]] of Object.entries(prompts)) {
    if (key !== 'impulso') await page.keyboard.press('ArrowRight');
    await expect(service(key)).toBeChecked();
    await expect(service(key)).toBeFocused();
    await expect(active).toHaveAttribute('data-questions', key);
    await expect(active.getByLabel(question)).toBeVisible();
    await expect(active.getByLabel(goal)).toBeVisible();
    await expect(active.locator('textarea')).toHaveAttribute('placeholder', new RegExp(example));
    await expect(form.locator('select:enabled')).toHaveCount(2);
    await expect(form.locator('textarea:enabled')).toHaveCount(1);
    await scan(key);
  }

  await service('escala').check();
  await active.locator('[name=situacion]').selectOption({ label: 'En una tienda física' });
  await active.locator('[name=objetivo]').selectOption({ label: 'Empezar a vender online' });
  await active.locator('textarea').fill('Borrador de catálogo');
  await page.locator('#nombre').fill('Prueba local');
  await page.locator('#correo').fill('ficticio@example.org');
  await service('escena').check();
  await expect(active.locator('textarea')).toHaveValue('');
  await expect(active.locator('[name=situacion]')).toHaveValue('');
  await active.locator('textarea').fill('Otro borrador que no debe enviarse');
  await service('escala').check();
  await expect(active.locator('textarea')).toHaveValue('Borrador de catálogo');
  await expect(active.locator('[name=situacion]')).toHaveValue('En una tienda física');
  await expect(page.locator('#nombre')).toHaveValue('Prueba local');

  await page.locator('#reply').getByRole('radio', { name: 'Teléfono' }).check();
  await expect(page.locator('#correo')).toBeDisabled();
  await page.locator('#telefono').fill('abc');
  await submit.click();
  await expect(page.locator('#telefono')).toBeFocused();
  await expect(page.locator('#error-phone')).toContainText('válido');
  await expect(page.locator('#error-consent')).toBeVisible();
  await scan('telefono-invalido');
  await page.locator('#telefono').fill('+34 000 000 000');
  await page.locator('[name=consentimiento]').check();
  await page.clock.fastForward(3100);
  await form.locator('[name=_gotcha]').evaluate(el => { (el as HTMLInputElement).value = 'trampa'; });
  await submit.click();
  await expect(status).toContainText('No se pudo enviar');
  expect(submitted).toHaveLength(0);
  await form.locator('[name=_gotcha]').evaluate(el => { (el as HTMLInputElement).value = ''; });
  await submit.click();
  await expect(status).toContainText('Inténtalo de nuevo');
  await expect(receipt).toBeHidden();
  await expect(status.locator('strong')).toBeHidden();
  await expect(submit).toBeEnabled();
  await expect(active.locator('textarea')).toHaveValue('Borrador de catálogo');
  await scan('reintento');
  await submit.click();
  await expect(status).toContainText('Te responderemos por teléfono');
  await expect(receipt).toBeInViewport({ ratio: 1 });
  await expect(receipt.locator('.letter')).toHaveCSS('animation-name', 'none');
  await expect(status).toBeFocused();
  await expect(submit).toBeDisabled();
  await expect(form.locator('[name=solucion]:checked')).toHaveCount(0);
  await expect(active).toHaveAttribute('data-questions', 'no_definido');
  await expect(page.locator('#correo')).toHaveValue('');
  await scan('recibido');
  expect(submitted).toHaveLength(2);
  expect(submitted[1]).toMatchObject({
    solucion: 'escala', situacion: 'En una tienda física', objetivo: 'Empezar a vender online',
    mensaje: 'Borrador de catálogo', canal: 'telefono', telefono: '+34 000 000 000',
    nombre: 'Prueba local', consentimiento: 'on',
  });
  expect(submitted[1]).not.toHaveProperty('correo');
  expect(submitted[1]).not.toHaveProperty('_gotcha');
  await page.clock.fastForward(30_100);
  await expect(submit).toBeEnabled();
  await service('escena').check();
  await expect(status).toBeHidden();
  await expect(active.locator('textarea')).toHaveValue('');
  await service('no_definido').check();
  await active.locator('[name=situacion]').selectOption({ index: 1 });
  await active.locator('[name=objetivo]').selectOption({ index: 1 });
  await page.locator('#nombre').fill('Consulta de prueba');
  await page.locator('#correo').fill('correo sin dominio');
  await submit.click();
  await expect(page.locator('#correo')).toBeFocused();
  await page.locator('#correo').fill('consulta@example.org');
  await page.locator('[name=consentimiento]').check();
  await submit.click();
  await expect(status).toContainText('Te responderemos por correo');
  await expect(receipt).toBeVisible();
  await expect(status.locator('strong')).toBeVisible();
  expect(submitted[2]).toMatchObject({ solucion: 'no_definido', canal: 'correo', correo: 'consulta@example.org' });
  expect(submitted[2]).not.toHaveProperty('telefono');
  expect(errors).toEqual([]);
});
