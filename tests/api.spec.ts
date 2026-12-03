import { test, expect, type Page } from '@playwright/test';
import { FILIAIS } from '../dados/filiais';
import { ehClimaAtual, temperaturaNaTela } from '../tipos/clima';

const ehAtual = (url: string) => url.includes('api.open-meteo.com') && url.includes('current=');

// Espera a resposta da Open-Meteo, mas avisa na hora se o pedido falhar (em vez de esperar o tempo do teste acabar)
async function respostaDaApi(page: Page, abre: () => Promise<unknown>): Promise<unknown> {
  const falhou = page.waitForEvent('requestfailed', (r) => ehAtual(r.url())).then((r) => {
    throw new Error(`A Open-Meteo não respondeu: ${r.failure()?.errorText ?? 'erro de rede'}`);
  });
  falhou.catch(() => {}); // se a resposta chegar primeiro, esse aviso nunca é usado
  const resposta = page.waitForResponse((r) => ehAtual(r.url()));
  await abre();
  const r = await Promise.race([resposta, falhou]);
  expect(r.ok(), `A Open-Meteo respondeu ${r.status()}`).toBe(true);
  return r.json();
}

test('a tela mostra a temperatura que a API mandou', async ({ page }) => {
  const corpo = await respostaDaApi(page, () => page.goto('')); // a espera começa antes do goto (EP06)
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
  const corpo = await respostaDaApi(page, () => page.goto(''));
  for (const item of corpo as unknown[]) {
    expect(item).toMatchObject({ current: { temperature_2m: expect.any(Number), weather_code: expect.any(Number) } });
  }
});
