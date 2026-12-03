import { test, expect } from '@playwright/test';
import { FILIAIS } from '../dados/filiais';
import { ehClimaAtual, temperaturaNaTela } from '../tipos/clima';

const ehAtual = (url: string) => url.includes('api.open-meteo.com') && url.includes('current=');

test('a tela mostra a temperatura que a API mandou', async ({ page }) => {
  const resposta = page.waitForResponse((r) => ehAtual(r.url())); // registrado antes do goto (EP06)
  await page.goto('');
  const corpo: unknown = await (await resposta).json();
  expect(Array.isArray(corpo)).toBe(true);
  const lista = corpo as unknown[];
  expect(lista).toHaveLength(FILIAIS.length);
  for (const [i, id] of FILIAIS.entries()) {
    const item = lista[i];
    if (!ehClimaAtual(item)) throw new Error(`A Open-Meteo mudou o formato da resposta (${id})`);
    await expect(page.getByTestId(`temperatura-${id}`)).toHaveText(temperaturaNaTela(item.current.temperature_2m));
  }
});

test('contrato: cada filial tem temperatura e código do clima', async ({ page }) => {
  const resposta = page.waitForResponse((r) => ehAtual(r.url()));
  await page.goto('');
  const corpo: unknown = await (await resposta).json();
  for (const item of corpo as unknown[]) {
    expect(item).toMatchObject({ current: { temperature_2m: expect.any(Number), weather_code: expect.any(Number) } });
  }
});
