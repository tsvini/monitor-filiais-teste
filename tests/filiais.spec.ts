import { test, expect } from '@playwright/test';
import { FILIAIS } from '../dados/filiais';

test('o mapa mostra as 8 filiais, com dado ao vivo', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('[data-test^="filial-"]')).toHaveCount(FILIAIS.length);
  for (const id of FILIAIS) {
    await expect(page.getByTestId(`temperatura-${id}`)).toHaveText(/^-?\d+°$/);
  }
  // a tela não pode mentir: dado salvo de outro dia não conta como ao vivo (EP01)
  await expect(page.getByTestId('fonte-dados')).toContainText('atualizados agora', { timeout: 15_000 });
});
