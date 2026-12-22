// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-accordion--default');

  expect(await page.locator('jp-accordion').screenshot()).toMatchSnapshot(
    'accordion-default.png'
  );
});

test.describe('Accordion behavior', () => {
  test('should set the ids of the items', async ({ page }) => {
    await page.goto('/iframe.html?id=components-accordion--default');

    const items = page.locator('jp-accordion-item');
    for (let i = 0; i < 3; i++) {
      await expect(items.nth(i)).toHaveAttribute('id', `accordion-${i + 1}`);
    }
  });

  test('should allow several expanded items in multi mode', async ({
    page
  }) => {
    await page.goto('/iframe.html?id=components-accordion--default');

    const items = page.locator('jp-accordion-item');
    await expect(page.locator('jp-accordion-item[expanded]')).toHaveCount(2);
    await items.nth(1).locator('button').click();
    await expect(page.locator('jp-accordion-item[expanded]')).toHaveCount(3);
  });

  test('should expand a single item in single mode', async ({ page }) => {
    await page.goto('/iframe.html?id=components-accordion--single-expand-mode');

    const accordion = page.locator('jp-accordion');
    const items = page.locator('jp-accordion-item');
    // Only the first item is expanded initially.
    await expect(page.locator('jp-accordion-item[expanded]')).toHaveCount(1);
    await expect(items.first()).toHaveAttribute('expanded', '');
    await expect(items.first()).toHaveAttribute('aria-disabled', 'true');

    await accordion.evaluate(node => {
      (window as any).changes = [];
      node.addEventListener('change', event => {
        if (event.target === node) {
          (window as any).changes.push((event as CustomEvent).detail);
        }
      });
    });

    await items.nth(2).locator('button').click();
    await expect(page.locator('jp-accordion-item[expanded]')).toHaveCount(1);
    await expect(items.nth(2)).toHaveAttribute('expanded', '');
    await expect(items.nth(2)).toHaveAttribute('aria-disabled', 'true');
    await expect(items.first()).not.toHaveAttribute('aria-disabled');

    // Clicking the expanded item keeps it expanded; Playwright does not click
    // in an element with aria-disabled, so click programmatically.
    await items
      .nth(2)
      .locator('button')
      .evaluate(button => (button as HTMLButtonElement).click());
    await expect(items.nth(2)).toHaveAttribute('expanded', '');

    expect(await page.evaluate(() => (window as any).changes)).toEqual([
      'accordion-3',
      'accordion-3'
    ]);
  });

  test('should navigate with the keyboard', async ({ page }) => {
    await page.goto('/iframe.html?id=components-accordion--default');

    const buttons = page.locator('jp-accordion-item button');
    await buttons.first().focus();

    await page.keyboard.press('ArrowDown');
    await expect(buttons.nth(1)).toBeFocused();
    await page.keyboard.press('End');
    await expect(buttons.nth(2)).toBeFocused();
    // Loops to the first item
    await page.keyboard.press('ArrowDown');
    await expect(buttons.first()).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await expect(buttons.nth(2)).toBeFocused();
    await page.keyboard.press('Home');
    await expect(buttons.first()).toBeFocused();
  });

  test('should handle the items after being reattached', async ({ page }) => {
    await page.goto('/iframe.html?id=components-accordion--single-expand-mode');

    const accordion = page.locator('jp-accordion');
    const items = page.locator('jp-accordion-item');
    await accordion.evaluate(node => {
      const parent = node.parentElement as HTMLElement;
      node.remove();
      parent.appendChild(node);
    });

    await items.nth(1).locator('button').click();
    await expect(page.locator('jp-accordion-item[expanded]')).toHaveCount(1);
    await expect(items.nth(1)).toHaveAttribute('expanded', '');
  });

  test('should keep the state of the items when reattached', async ({
    page
  }) => {
    await page.goto('/iframe.html?id=components-accordion--single-expand-mode');

    const accordion = page.locator('jp-accordion');
    const items = page.locator('jp-accordion-item');
    await expect(items.first()).toHaveAttribute('expanded', '');

    // Focus another item without expanding it.
    await items.nth(1).locator('button').focus();
    await accordion.evaluate(async node => {
      const parent = node.parentElement as HTMLElement;
      node.remove();
      parent.appendChild(node);
      // Wait for the items to be updated.
      await new Promise(resolve => requestAnimationFrame(resolve));
    });

    await expect(page.locator('jp-accordion-item[expanded]')).toHaveCount(1);
    await expect(items.first()).toHaveAttribute('expanded', '');
    await expect(items.first()).toHaveAttribute('aria-disabled', 'true');
    await expect(items.nth(1)).not.toHaveAttribute('aria-disabled');
  });

  test('should keep the last opened item when switching to single mode', async ({
    page
  }) => {
    await page.goto('/iframe.html?id=components-accordion--default');

    const accordion = page.locator('jp-accordion');
    const items = page.locator('jp-accordion-item');
    const expanded = page.locator('jp-accordion-item[expanded]');
    await expect(expanded).toHaveCount(2);

    // Close all the items, then open them in a different order than the DOM.
    for (const item of await expanded.all().then(all => all.reverse())) {
      await item.locator('button').click();
    }
    await expect(expanded).toHaveCount(0);
    await items.nth(2).locator('button').click();
    await items.nth(1).locator('button').click();
    await items.nth(0).locator('button').click();
    // Close the last opened one: the previous one should be kept.
    await items.nth(0).locator('button').click();
    await expect(expanded).toHaveCount(2);

    await accordion.evaluate(node =>
      node.setAttribute('expand-mode', 'single')
    );
    await expect(expanded).toHaveCount(1);
    await expect(items.nth(1)).toHaveAttribute('expanded', '');
    await expect(items.nth(1)).toHaveAttribute('aria-disabled', 'true');
  });

  test('should keep the first expanded item when none was opened by the user', async ({
    page
  }) => {
    await page.goto('/iframe.html?id=components-accordion--default');

    const expanded = page.locator('jp-accordion-item[expanded]');
    await expect(expanded).toHaveCount(2);
    const id = (await expanded.first().getAttribute('id')) as string;

    await page
      .locator('jp-accordion')
      .evaluate(node => node.setAttribute('expand-mode', 'single'));
    await expect(expanded).toHaveCount(1);
    await expect(expanded).toHaveAttribute('id', id);
  });

  test('should allow closing the item when switching to multi mode', async ({
    page
  }) => {
    await page.goto('/iframe.html?id=components-accordion--single-expand-mode');

    const first = page.locator('jp-accordion-item').first();
    await expect(first).toHaveAttribute('aria-disabled', 'true');

    await page
      .locator('jp-accordion')
      .evaluate(node => node.setAttribute('expand-mode', 'multi'));
    await expect(first).not.toHaveAttribute('aria-disabled');
    await expect(first).toHaveAttribute('expanded', '');
    await first.locator('button').click();
    await expect(first).not.toHaveAttribute('expanded');
  });
});
