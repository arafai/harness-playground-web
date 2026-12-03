import { test, expect } from '@playwright/test';

const id = process.env.HARNESS_EXECUTION_ID;

test('EAC-1: Saved items heading shows the count and updates after a save', async ({ page }) => {
  await page.setExtraHTTPHeaders({ 'X-Acceptance-Criterion': 'EAC-1' });
  await page.goto(process.env.HARNESS_TARGET_WEB_URL);

  const heading = page.getByTestId('eac-1-saved-heading');
  await expect(heading).toHaveText(/^Saved items \(\d+\)$/);
  const n = Number(/\((\d+)\)/.exec(await heading.textContent())[1]);

  await page.getByTestId('eac-2-title-input').fill(`Count check ${id}`);
  await page.getByTestId('eac-2-save-button').click();

  await expect(heading).toHaveText(`Saved items (${n + 1})`);
});
