// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../../utilities/storybook/playwright.js';

test('the focus ring follows keyboard navigation between a button and a link', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-button--accent');
  await page.evaluate(() => {
    document.body.innerHTML =
      '<jp-button>Save</jp-button><jp-anchor href="#">Cancel</jp-anchor>';
  });

  const button = page.getByRole('button', { name: 'Save' });
  const link = page.getByRole('link', { name: 'Cancel' });

  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('outline-style', 'solid');
  await expect(button).toHaveCSS('outline-width', '2px');
  await expect(link).toHaveCSS('outline-style', 'none');

  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  await expect(link).toHaveCSS('outline-width', '2px');
  await expect(button).toHaveCSS('outline-style', 'none');
});
