import { test, expect } from '@playwright/test';
import { HAR_27_11 } from '../dados/filiais';

test('o mapa não mudou', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-27T10:00:00-03:00'));
  await page.routeFromHAR(HAR_27_11, { url: '**/api.open-meteo.com/**', notFound: 'abort' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  await expect(page.getByTestId('temperatura-londres')).toHaveText('5°');
  await expect(page.getByTestId('mapa')).toHaveScreenshot('mapa.png', {
    mask: [page.locator('[data-test^="temperatura-"]'), page.getByTestId('relogio-brasilia')],
  });
});
