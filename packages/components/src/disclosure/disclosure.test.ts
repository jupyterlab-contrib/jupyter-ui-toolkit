// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-disclosure--default');

  expect(await page.locator('jp-disclosure').screenshot()).toMatchSnapshot(
    'disclosure-default.png'
  );
});

test('should toggle the content when clicking the summary', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-disclosure--default');

  const disclosure = page.locator('jp-disclosure');
  const summary = disclosure.locator('summary');
  await expect(disclosure).not.toHaveAttribute('expanded');
  await expect(summary).toHaveAttribute('aria-expanded', 'false');
  await expect(disclosure.locator('div').first()).toBeHidden();

  await summary.click();
  await expect(disclosure).toHaveAttribute('expanded', '');
  await expect(summary).toHaveAttribute('aria-expanded', 'true');
  await expect(disclosure.locator('div').first()).toBeVisible();

  await summary.click();
  await expect(disclosure).not.toHaveAttribute('expanded');
  await expect(disclosure.locator('div').first()).toBeHidden();
});

test('should emit a toggle event when toggled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-disclosure--default');

  const disclosure = page.locator('jp-disclosure');
  await disclosure.evaluate(node => {
    (window as any).toggleCount = 0;
    node.addEventListener('toggle', () => {
      (window as any).toggleCount++;
    });
  });

  await disclosure.evaluate(node => (node as any).toggle());
  await expect(disclosure).toHaveAttribute('expanded', '');
  await disclosure.evaluate(node => (node as any).hide());
  await expect(disclosure).not.toHaveAttribute('expanded');

  expect(await page.evaluate(() => (window as any).toggleCount)).toBe(2);
});

test('should open the content when setting the expanded attribute', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-disclosure--default');

  const disclosure = page.locator('jp-disclosure');
  await disclosure.evaluate(node => node.setAttribute('expanded', ''));
  await expect(disclosure.locator('details')).toHaveAttribute('open', '');
  await expect(disclosure.locator('summary')).toHaveAttribute(
    'aria-expanded',
    'true'
  );
});

test('should render the title as default summary', async ({ page }) => {
  await page.goto('/iframe.html?id=components-disclosure--default');

  await expect(page.locator('jp-disclosure').locator('summary')).toContainText(
    'More about Flash'
  );
  await expect(page.locator('jp-disclosure')).toHaveAttribute(
    'appearance',
    'accent'
  );
});

test('should accept the methods before the first render', async ({ page }) => {
  await page.goto('/iframe.html?id=components-disclosure--default');
  await page.locator('jp-disclosure').waitFor();

  await page.evaluate(() => {
    const create = (id: string) => {
      const disclosure = document.createElement('jp-disclosure');
      disclosure.id = id;
      disclosure.setAttribute('title', id);
      disclosure.innerHTML = '<p>Content</p>';
      document.body.appendChild(disclosure);
      return disclosure as any;
    };
    create('shown').show();
    create('toggled').toggle();
    const hidden = create('hidden');
    hidden.show();
    hidden.hide();
  });

  for (const id of ['shown', 'toggled']) {
    const disclosure = page.locator(`#${id}`);
    await expect(disclosure).toHaveAttribute('expanded', '');
    await expect(disclosure.locator('details')).toHaveJSProperty('open', true);
  }
  const hidden = page.locator('#hidden');
  await expect(hidden).not.toHaveAttribute('expanded');
  await expect(hidden.locator('details')).toHaveJSProperty('open', false);
});
