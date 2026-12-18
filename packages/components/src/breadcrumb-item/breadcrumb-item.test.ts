// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb-item--default');

  expect(await page.locator('jp-breadcrumb-item').screenshot()).toMatchSnapshot(
    'breadcrumb-item-default.png'
  );
});

test('Without href', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb-item--without-href');

  expect(await page.locator('jp-breadcrumb-item').screenshot()).toMatchSnapshot(
    'breadcrumb-item-without-href.png'
  );
});

test('With Start Icon', async ({ page }) => {
  await page.goto(
    '/iframe.html?id=components-breadcrumb-item--with-start-icon'
  );

  expect(await page.locator('jp-breadcrumb-item').screenshot()).toMatchSnapshot(
    'breadcrumb-item-with-start-icon.png'
  );
});

test('With End Icon', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb-item--with-end-icon');

  expect(await page.locator('jp-breadcrumb-item').screenshot()).toMatchSnapshot(
    'breadcrumb-item-with-end-icon.png'
  );
});

test('should render a link only if href is set', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb-item--default');

  const item = page.locator('jp-breadcrumb-item');
  await expect(item.locator('a')).toHaveAttribute('href', '#');

  await item.evaluate(node => node.removeAttribute('href'));
  await expect(item.locator('a')).toHaveCount(0);
  await expect(item).toContainText('Breadcrumb item');
});

test.describe('jpBreadcrumbItem options', () => {
  test('should render the custom separator', async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-breadcrumb-item--with-custom-separator'
    );

    await expect(
      page.locator('custom-breadcrumb-item').locator('.separator')
    ).toHaveText('>');
  });

  test('should keep the default separator of the default element', async ({
    page
  }) => {
    await page.goto(
      '/iframe.html?id=components-breadcrumb-item--with-custom-separator'
    );

    await page.evaluate(() => {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<jp-breadcrumb-item>Breadcrumb item</jp-breadcrumb-item>'
      );
    });

    await expect(
      page.locator('jp-breadcrumb-item').locator('.separator')
    ).toHaveText('/');
  });
});
