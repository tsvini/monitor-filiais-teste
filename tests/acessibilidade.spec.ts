import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { HAR_27_11 } from '../dados/filiais';

// Problemas graves que já têm card aberto com a Gabriela. Corrigiu um? Tira daqui.
const CONHECIDOS = ['color-contrast', 'label-content-name-mismatch'];

test('nenhum problema grave de acessibilidade novo', async ({ page }) => {
  await page.routeFromHAR(HAR_27_11, { url: '**/api.open-meteo.com/**', notFound: 'abort' });
  await page.goto('');
  await expect(page.getByTestId('temperatura-londres')).toHaveText('5°');
  const { violations } = await new AxeBuilder({ page }).analyze();
  const graves = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id).sort();
  expect(graves).toEqual(CONHECIDOS);
});

test('dá pra abrir uma filial só com o teclado, sem animação', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  await page.getByTestId('filial-londres').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('sala')).toBeVisible();
  await expect(page.getByTestId('sala-cidade')).toContainText('Londres');
});
