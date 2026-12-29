import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('axe detecta un control sin nombre', async ({page}) => {
  await page.setContent('<button></button>');
  expect((await new AxeBuilder({page}).analyze()).violations.some(v=>v.id==='button-name')).toBeTruthy();
});
for (const width of [1440,390,320]) {
  test('Mesa y privacidad a '+width, async ({page,baseURL}, info) => {
    await page.setViewportSize({width,height:900});
    const errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    page.on('console', m=>{if(m.type()==='error')errors.push(m.text())});
    await page.route('**/*', route => route.request().url().startsWith(baseURL+'/') && route.request().method()==='GET' ? route.continue() : route.abort());
    for (const [path,heading,next] of [['/mesa/','Gomgora Google Business Profile','/mesa/privacidad/'],['/mesa/privacidad/','Privacidad de Mesa','/mesa/']]) {
      const response=await page.goto(path);
      expect(response.status()).toBe(200);
      await expect(page.getByRole('heading',{level:1})).toHaveText(heading);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://gomgora.com'+path);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content','https://gomgora.com'+path);
      await page.evaluate(()=>document.fonts.ready);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if(path==='/mesa/') await expect(page.getByRole('link',{name:'Acceder a Mesa'})).toHaveAttribute('href','https://perfilempresas.gomgora.com/');
      else await expect(page.getByText(/OpenRouter/)).toBeVisible();
      const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      await info.attach('axe-'+path.split('/')[2],{body:JSON.stringify({violations:results.violations,incomplete:results.incomplete}),contentType:'application/json'});
      expect.soft(results.violations.map(v=>v.id)).toEqual([]);
      await page.screenshot({path:info.outputPath(path==='/mesa/'?'mesa.png':'privacidad.png'),fullPage:true});
      await page.keyboard.press('Tab');
      await expect(page.locator('.skip-link')).toBeFocused();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await expect(page.locator('nav a').last()).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(baseURL+next);
    }
    expect(errors).toEqual([]);
  });
}
