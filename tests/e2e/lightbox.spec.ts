import { expect, test } from '@playwright/test';
import { expectDiagramsDrawn } from './helpers';

test.beforeEach(async ({ page }) => {
  await page.goto('/writing-diagrams/');
  await expectDiagramsDrawn(page);
});

test('Enlarge opens the diagram in a dialog and the close button closes it', async ({ page }) => {
  const enlarge = page.getByRole('button', { name: 'Enlarge flowchart' }).first();
  await enlarge.click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('svg').first()).toBeVisible();

  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toBeHidden();
});

test('Escape closes the dialog and returns focus to Enlarge', async ({ page }) => {
  const enlarge = page.getByRole('button', { name: 'Enlarge flowchart' }).first();
  // The button stays hidden until the lightbox is set up, after Mermaid has drawn the diagram.
  await expect(enlarge).toBeVisible();
  await enlarge.focus();
  await page.keyboard.press('Enter');

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(enlarge).toBeFocused();
});

test('the source button shows and hides the highlighted source', async ({ page }) => {
  const figure = page.locator('.mermaid-figure').first();
  const toggle = figure.locator('button.mermaid-source-toggle');
  const source = figure.locator('.mermaid-source');
  await expect(source).toBeHidden();

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(source).toBeVisible();
  await expect(source.locator('pre[data-language="mermaid"]')).toContainText('Draft');

  await toggle.click();
  await expect(source).toBeHidden();
});

test('the component and the fence show the same Expressive Code source panel', async ({ page }) => {
  const figures = page.locator('.mermaid-figure');
  await expect(figures).toHaveCount(2);
  for (const index of [0, 1]) {
    const figure = figures.nth(index);
    await figure.locator('button.mermaid-source-toggle').click();
    const panel = figure.locator('.mermaid-source .expressive-code');
    await expect(panel.locator('figure.frame')).toBeVisible();
    await expect(panel.locator('.copy button')).toHaveCount(1);
  }
});
