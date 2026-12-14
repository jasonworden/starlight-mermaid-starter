import { expect, test } from '@playwright/test';
import { neutral } from 'astro-mermaid-kit/palettes';
import { collectErrors, expectDiagramsDrawn, hexToRgb } from './helpers';

test('every gallery diagram is drawn as an SVG without a console error', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/gallery/');
  expect(await expectDiagramsDrawn(page)).toBe(26);
  expect(errors).toEqual([]);
});

test('the MDX page draws its fence and its MermaidDiagram component', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/writing-diagrams/');
  expect(await expectDiagramsDrawn(page)).toBe(2);
  expect(errors).toEqual([]);
});

test("Starlight's theme switch draws the diagrams again in the dark palette", async ({ page }) => {
  await page.goto('/');
  await expectDiagramsDrawn(page);

  // The fill of the home page flowchart's first node, as the browser paints it.
  const nodeFill = () =>
    page
      .locator('pre.mermaid > svg .node')
      .first()
      .locator('rect, path, polygon')
      .first()
      .evaluate((shape) => getComputedStyle(shape).fill);
  expect(await nodeFill()).toBe(hexToRgb(neutral.light.node));

  await page.getByRole('combobox', { name: 'Select theme' }).first().selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(nodeFill).toBe(hexToRgb(neutral.dark.node));
  await expectDiagramsDrawn(page);
});
