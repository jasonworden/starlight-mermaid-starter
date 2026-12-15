import { expect, type Page } from '@playwright/test';

/** Collects console errors and uncaught exceptions, so a test can assert there were none. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

/**
 * Waits until every `pre.mermaid` on the page holds a drawn `<svg>`, and returns how many. A
 * diagram in a tab that is not showing counts: it is drawn, and seen once its tab is opened.
 */
export async function expectDiagramsDrawn(page: Page): Promise<number> {
  const diagrams = page.locator('pre.mermaid');
  const count = await diagrams.count();
  expect(count, 'page has diagrams').toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    await expect(diagrams.nth(i).locator(':scope > svg')).toBeAttached();
  }
  return count;
}

/** Converts `#rrggbb` to the `rgb(r, g, b)` form `getComputedStyle` returns. */
export function hexToRgb(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
}
