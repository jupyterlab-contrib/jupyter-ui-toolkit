// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-avatar--default');

  expect(await page.locator('jp-avatar').screenshot()).toMatchSnapshot(
    'avatar-default.png'
  );
});

test('Square', async ({ page }) => {
  await page.goto('/iframe.html?id=components-avatar--square');

  expect(await page.locator('jp-avatar').screenshot()).toMatchSnapshot(
    'avatar-square.png'
  );
});

test('With Image', async ({ page }) => {
  await page.goto('/iframe.html?id=components-avatar--with-image');

  expect(await page.locator('jp-avatar').screenshot()).toMatchSnapshot(
    'avatar-with-image.png'
  );
});

test('should render an image from the src attribute', async ({ page }) => {
  await page.goto('/iframe.html?id=components-avatar--default');

  await page.evaluate(() => {
    document.body.innerHTML =
      '<jp-avatar src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="Avatar"></jp-avatar>';
  });

  const image = page.locator('jp-avatar img.media');
  await expect(image).toHaveAttribute('alt', 'Avatar');
  await expect(page.locator('jp-avatar')).toHaveAttribute('shape', 'circle');
});
