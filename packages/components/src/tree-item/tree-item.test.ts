// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tree-item--default');

  expect(await page.locator('jp-tree-item').screenshot()).toMatchSnapshot(
    'tree-item-default.png'
  );
});

test('Selected', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tree-item--selected');

  expect(await page.locator('jp-tree-item').screenshot()).toMatchSnapshot(
    'tree-item-selected.png'
  );
});

test('With Before Content', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tree-item--with-before-content');

  expect(await page.locator('jp-tree-item').screenshot()).toMatchSnapshot(
    'tree-item-with-before-content.png'
  );
});

test('With After Content', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tree-item--with-after-content');

  expect(await page.locator('jp-tree-item').screenshot()).toMatchSnapshot(
    'tree-item-with-after-content.png'
  );
});

test.describe('Custom glyph', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-tree-item--with-custom-glyph');
  });

  test('should render the custom glyph', async ({ page }) => {
    const item = page.locator('custom-tree-item').first();
    const button = item.locator('.expand-collapse-button');
    await expect(button).toHaveText('›');
    await expect(button.locator('svg')).toHaveCount(0);

    await button.click();
    await expect(item).toHaveAttribute('aria-expanded', 'true');
    // The nested item is indented, whatever the prefix.
    const nested = page.locator('custom-tree-item custom-tree-item');
    await expect(nested).toBeVisible();
    expect(
      await nested.evaluate(node =>
        getComputedStyle(node)
          .getPropertyValue('--tree-item-nested-width')
          .trim()
      )
    ).toBe('1em');
  });

  test('should keep the default glyph of the default element', async ({
    page
  }) => {
    await page.evaluate(() => {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<jp-tree-item>Item<jp-tree-item>Nested</jp-tree-item></jp-tree-item>'
      );
    });
    await expect(
      page.locator('jp-tree-item').first().locator('svg.expand-collapse-glyph')
    ).toHaveCount(1);
  });
});
