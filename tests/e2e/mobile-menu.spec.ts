import { expect, test } from '@playwright/test';

// The pages with no sidebar (the home page and the 404 page) get their own phone menu
// (src/components/Header.astro), since Starlight's phone menu is the sidebar.
test.describe('phone menu on the pages with no sidebar', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const path of ['/', '/no-such-page/']) {
    test(`opens and closes on ${path}`, async ({ page }) => {
      await page.goto(path);
      const button = page.locator('button[popovertarget="site-menu"]');
      const menu = page.locator('#site-menu');
      await expect(button).toBeVisible();
      await expect(menu).toBeHidden();

      await button.click();
      await expect(menu).toBeVisible();
      for (const [name, href] of [
        ['Getting started', '/getting-started/'],
        ['Diagram gallery', '/gallery/'],
        ['llms.txt', '/ai-tools/'],
      ] as const) {
        await expect(menu.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
      }
      // GitHub stays in the footer; the menu's bottom row is llms.txt and the theme switch.
      await expect(menu.getByRole('link', { name: 'GitHub' })).toBeHidden();
      await expect(menu.getByRole('switch')).toBeVisible();

      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
    });
  }

  test('leaves the docs pages to Starlight', async ({ page }) => {
    await page.goto('/getting-started/');
    await expect(page.locator('#site-menu')).toHaveCount(0);
    await expect(page.locator('button[popovertarget="starlight__sidebar"]')).toBeVisible();
  });
});

test('hides the phone menu on a desktop screen', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('button[popovertarget="site-menu"]')).toBeHidden();
  await expect(page.locator('header .right-group')).toBeVisible();
});
