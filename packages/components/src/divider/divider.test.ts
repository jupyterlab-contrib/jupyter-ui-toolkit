// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-divider--default');

  expect(await page.locator('jp-divider').screenshot()).toMatchSnapshot(
    'divider-default.png'
  );
});

test('Vertical', async ({ page }) => {
  await page.goto('/iframe.html?id=components-divider--vertical');

  expect(await page.locator('jp-divider').screenshot()).toMatchSnapshot(
    'divider-vertical.png'
  );
});

test('should set the separator role and orientation', async ({ page }) => {
  await page.goto('/iframe.html?id=components-divider--vertical');

  const element = page.locator('jp-divider');
  await expect(element).toHaveAttribute('role', 'separator');
  await expect(element).toHaveAttribute('aria-orientation', 'vertical');
});
