// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-icon--default');
  expect(await page.locator('jp-icon').screenshot()).toMatchSnapshot(
    'icon-default.png'
  );
});
test('ChangeIcon', async ({ page }) => {
  await page.goto('/iframe.html?id=components-icon--change-icon');
  await page.waitForTimeout(2000);
  expect(await page.locator('jp-icon').screenshot()).toMatchSnapshot(
    'icon-change-icon.png'
  );
});

test('should render the registered icon', async ({ page }) => {
  await page.goto('/iframe.html?id=components-icon--default');

  await expect(page.locator('jp-icon').locator('svg')).toHaveAttribute(
    'viewBox',
    '0 0 24 24'
  );
  await expect(page.locator('jp-icon').locator('svg')).toHaveAttribute(
    'width',
    '24'
  );
});

test('should render the default icon for an unknown name', async ({ page }) => {
  await page.goto('/iframe.html?id=components-icon--default');

  const icon = page.locator('jp-icon');
  await icon.evaluate(node => node.setAttribute('name', 'unknown'));
  await expect(icon.locator('svg')).toHaveAttribute('width', '16');
});

test('should rerender the icons when an icon is registered', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-icon--default');

  const icon = page.locator('jp-icon');
  await icon.evaluate(node => {
    node.setAttribute('name', 'new-icon');
    (node.constructor as any).register({
      name: 'new-icon',
      svgStr: '<svg class="new-icon" viewBox="0 0 10 10"></svg>'
    });
  });
  await expect(icon.locator('svg')).toHaveClass('new-icon');
});

test('should rerender the icons when the default icon is set', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-icon--default');

  const icon = page.locator('jp-icon');
  await icon.evaluate(node => {
    node.setAttribute('name', 'unknown');
    (node.constructor as any).setDefaultIcon(
      '<svg class="custom-default" viewBox="0 0 10 10"></svg>'
    );
  });
  await expect(icon.locator('svg')).toHaveClass('custom-default');
});

test('should rerender an icon reattached after its icon was registered', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-icon--default');

  const icon = page.locator('jp-icon');
  await icon.locator('svg').waitFor();
  await icon.evaluate(node => {
    const parent = node.parentElement as HTMLElement;
    node.remove();
    (node.constructor as any).register({
      name: node.getAttribute('name'),
      svgStr: '<svg class="reattached-icon" viewBox="0 0 10 10"></svg>'
    });
    parent.appendChild(node);
  });
  await expect(icon.locator('svg')).toHaveClass('reattached-icon');
});
