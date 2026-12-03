import { test, expect } from '@playwright/test';

test('o relógio de Brasília segue o page.clock', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-10T10:30:00-03:00'));
  await page.goto('');
  await expect(page.getByTestId('relogio-brasilia')).toHaveText('10:30');
});

test('Nova York sem horário de verão em dezembro', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-10T15:00:00Z')); // 10h em Nova York (UTC−5)
  await page.goto('');
  await expect(page.getByTestId('filial-nova-york')).toContainText('10:00');
});
