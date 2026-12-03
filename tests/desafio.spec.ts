import { test, expect } from '@playwright/test';

// Desafio final: na versão 2.4 (?versao=sexta), Dubai ficava sem temperatura.
// O card foi aceito e a Gabriela corrigiu: o teste roda na versão corrigida.
test('versão 2.4: Dubai mostra a temperatura', async ({ page }) => {
  await page.goto('?versao=sexta&corrigido=sexta');
  await expect(page.getByTestId('temperatura-dubai')).toHaveText(/^-?\d+°$/);
});
