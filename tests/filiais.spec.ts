import { test, expect } from '@playwright/test';
import { FILIAIS } from '../dados/filiais';

test('o mapa mostra as 8 filiais, cada uma com a temperatura', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('[data-test^="filial-"]')).toHaveCount(FILIAIS.length);
  for (const id of FILIAIS) {
    await expect(page.getByTestId(`temperatura-${id}`)).toHaveText(/^-?\d+°$/);
  }
});
