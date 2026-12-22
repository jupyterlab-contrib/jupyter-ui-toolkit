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
});
