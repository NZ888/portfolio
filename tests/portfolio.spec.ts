import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('all locales render with translated metadata and working language links', async ({ page }) => {
  for (const locale of ['en', 'pl', 'uk']) {
    await page.goto(`/${locale}`);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('article.project')).toHaveCount(4);
    await page.getByRole('link', { name: locale === 'pl' ? 'Українська' : 'Polski', exact: true }).click();
    await expect(page).toHaveURL(locale === 'pl' ? /\/uk$/ : /\/pl$/);
  }
});
test('responsive layouts do not overflow and mobile menu works', async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of ['en', 'pl', 'uk']) {
      await page.goto(`/${locale}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/en');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.locator('#main-navigation').getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
});
test('accessible content, notes, keyboard entry and no browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const locale of ['en', 'pl', 'uk']) {
    await page.goto(`/${locale}`);
    const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(scan.violations).toEqual([]);
  }
  await page.goto('/en');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.locator('.project-details summary').first().click();
  await expect(page.locator('.project-details').first()).toHaveAttribute('open', '');
  expect(errors).toEqual([]);
  for (const href of await page.locator('a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')))) expect(href).not.toBe('');
});
test('English default, metadata assets and reduced motion', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en$/);
  for (const path of ['/icon.svg', '/robots.txt', '/sitemap.xml', '/en/opengraph-image', '/pl/opengraph-image', '/uk/opengraph-image']) expect((await request.get(path)).status()).toBe(200);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.orbit-two')).toHaveCSS('animation-name', 'none');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: 'test-results/desktop.png', fullPage: true });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({ path: 'test-results/mobile.png', fullPage: true });
});
