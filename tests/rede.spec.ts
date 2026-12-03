import { test, expect } from '@playwright/test';
import { HAR_27_11, indice } from '../dados/filiais';
import { NOME_CLIMA } from '../tipos/clima';

test('tempestade em Londres e neve em Reykjavik', async ({ page }) => {
  await page.route('**/api.open-meteo.com/**', async (route) => {
    if (!route.request().url().includes('current=')) return route.fallback();
    const resposta = await route.fetch(); // a resposta de verdade...
    const json = await resposta.json();
    json[indice('londres')].current.weather_code = 95; // ...com tempestade (95 a 99)
    json[indice('reykjavik')].current.weather_code = 73; // ...e neve (71 a 77)
    await route.fulfill({ response: resposta, json });
  });
  await page.goto('');
  await expect(page.getByTestId('filial-londres')).toHaveAttribute('aria-label', new RegExp(NOME_CLIMA.tempestade));
  await expect(page.getByTestId('filial-reykjavik')).toHaveAttribute('aria-label', new RegExp(NOME_CLIMA.neve));
});

test('dia gravado: a tela de 27/11 com routeFromHAR', async ({ page }) => {
  await page.routeFromHAR(HAR_27_11, { url: '**/api.open-meteo.com/**', notFound: 'abort' });
  await page.goto('');
  await expect(page.getByTestId('temperatura-londres')).toHaveText('5°');
  await expect(page.getByTestId('filial-londres')).toHaveAttribute('aria-label', /Nublado/);
});
