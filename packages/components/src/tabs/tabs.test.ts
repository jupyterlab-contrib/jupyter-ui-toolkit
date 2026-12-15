// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--default');

  expect(await page.locator('jp-tabs').screenshot()).toMatchSnapshot(
    'tabs-default.png'
  );
});

test('Vertical', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--vertical');

  expect(await page.locator('jp-tabs').screenshot()).toMatchSnapshot(
    'tabs-vertical.png'
  );
});

test('Without Indicator', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--without-indicator');

  expect(await page.locator('jp-tabs').screenshot()).toMatchSnapshot(
    'tabs-without-indicator.png'
  );
});

test('should assign the tab panels to the tabs', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--default');

  const panels = page.locator('jp-tab-panel');
  await expect(panels.first()).toHaveAttribute('role', 'tabpanel');
  await expect(panels.first()).toHaveAttribute('slot', 'tabpanel');
  await expect(panels.first()).toBeVisible();
  await expect(panels.nth(1)).toBeHidden();
});
