// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb--default');

  expect(await page.locator('jp-breadcrumb').screenshot()).toMatchSnapshot(
    'breadcrumb-default.png'
  );
});

test('With Custom Children', async ({ page }) => {
  await page.goto(
    '/iframe.html?id=components-breadcrumb--with-custom-children'
  );

  expect(await page.locator('jp-breadcrumb').screenshot()).toMatchSnapshot(
    'breadcrumb-with-custom-children.png'
  );
});

test('With Start Icon', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb--with-start-icon');

  expect(await page.locator('jp-breadcrumb').screenshot()).toMatchSnapshot(
    'breadcrumb-with-start-icon.png'
  );
});

test('With End Icon', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb--with-end-icon');

  expect(await page.locator('jp-breadcrumb').screenshot()).toMatchSnapshot(
    'breadcrumb-with-end-icon.png'
  );
});

test('should hide the last separator and mark the last item as current', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-breadcrumb--default');

  const breadcrumb = page.locator('jp-breadcrumb');
  await expect(breadcrumb).toHaveAttribute('role', 'navigation');

  const items = page.locator('jp-breadcrumb-item');
  await expect(items).toHaveCount(3);
  await expect(items.first().locator('.separator')).toHaveCount(1);
  await expect(items.last().locator('.separator')).toHaveCount(0);

  await expect(items.first().locator('a')).not.toHaveAttribute(
    'aria-current',
    'page'
  );
  await expect(items.last().locator('a')).toHaveAttribute(
    'aria-current',
    'page'
  );
  // The host is not exposed in the accessibility tree between the list and
  // its list item.
  await expect(items.last()).not.toHaveAttribute('aria-current');
});
