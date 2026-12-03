import { test, expect } from '@playwright/test';

test('Nova York segue o horário de verão', async ({ page }) => {
  // 10 de julho, 15h UTC: em Nova York (UTC−4 no verão) são 11h
  await page.clock.setFixedTime(new Date('2026-07-10T15:00:00Z'));
  await page.goto(process.env.BASE_URL!);
  await expect(page.getByTestId('filial-nova-york')).toContainText('11:00');
});
