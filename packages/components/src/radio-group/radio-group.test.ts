// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

// The radios fade to their disabled style with a CSS transition; take the
// screenshot once transitions have ended.
const screenshotOptions = { animations: 'disabled' as const };

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio-group--default');

  expect(
    await page.locator('jp-radio-group').screenshot(screenshotOptions)
  ).toMatchSnapshot('radio-group-default.png');
});

test('Vertical', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio-group--vertical');

  expect(
    await page.locator('jp-radio-group').screenshot(screenshotOptions)
  ).toMatchSnapshot('radio-group-vertical.png');
});

test('Disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio-group--with-disabled');
  // The group propagates the disabled state to its radios asynchronously.
  await expect(page.locator('jp-radio:not([disabled])')).toHaveCount(0);

  expect(
    await page.locator('jp-radio-group').screenshot(screenshotOptions)
  ).toMatchSnapshot('radio-group-disabled.png');
});

test('Read-only', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio-group--with-read-only');
  // The group propagates the read-only state to its radios asynchronously.
  await expect(page.locator('jp-radio:not([readonly])')).toHaveCount(0);

  expect(
    await page.locator('jp-radio-group').screenshot(screenshotOptions)
  ).toMatchSnapshot('radio-group-read-only.png');
});

test('Error', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio-group--with-error');

  expect(
    await page.locator('jp-radio-group').screenshot(screenshotOptions)
  ).toMatchSnapshot('radio-group-error.png');
});

test.describe('Radio group behavior', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-radio-group--default');
    await page.locator('jp-radio-group').waitFor();
  });

  test('should have the radiogroup role', async ({ page }) => {
    await expect(page.locator('jp-radio-group')).toHaveAttribute(
      'role',
      'radiogroup'
    );
  });

  test('should set the value and emit a change event on click', async ({
    page
  }) => {
    const group = page.locator('jp-radio-group');
    await group.evaluate(node => {
      (window as any).changeCount = 0;
      node.addEventListener('change', () => (window as any).changeCount++);
    });

    await page.locator('jp-radio[value="oranges"]').click();

    await expect(group).toHaveAttribute('value', 'oranges');
    await expect(page.locator('jp-radio[value="oranges"]')).toHaveAttribute(
      'aria-checked',
      'true'
    );
    expect(await page.evaluate(() => (window as any).changeCount)).toBe(1);

    await page.locator('jp-radio[value="kiwi"]').click();
    await expect(group).toHaveAttribute('value', 'kiwi');
    await expect(page.locator('jp-radio[value="oranges"]')).toHaveAttribute(
      'aria-checked',
      'false'
    );
    expect(await page.evaluate(() => (window as any).changeCount)).toBe(2);
  });

  test('should check the radio matching the value', async ({ page }) => {
    await page
      .locator('jp-radio-group')
      .evaluate(node => node.setAttribute('value', 'mango'));

    await expect(page.locator('jp-radio[value="mango"]')).toHaveAttribute(
      'aria-checked',
      'true'
    );
    await expect(page.locator('jp-radio[aria-checked="true"]')).toHaveCount(1);
  });

  test('should navigate with the arrow keys', async ({ page }) => {
    await page.locator('jp-radio[value="apples"]').click();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('jp-radio-group')).toHaveAttribute(
      'value',
      'oranges'
    );
    await expect(page.locator('jp-radio[value="oranges"]')).toBeFocused();

    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    // Loops to the last radio
    await expect(page.locator('jp-radio-group')).toHaveAttribute(
      'value',
      'pineapple'
    );
  });

  test('should have a single radio in the tab sequence', async ({ page }) => {
    await expect(page.locator('jp-radio[tabindex="0"]')).toHaveCount(1);
    await page.locator('jp-radio[value="bananas"]').click();
    await expect(page.locator('jp-radio[tabindex="0"]')).toHaveCount(1);
    await expect(page.locator('jp-radio[value="bananas"]')).toHaveAttribute(
      'tabindex',
      '0'
    );
  });

  test('should propagate the disabled state', async ({ page }) => {
    const group = page.locator('jp-radio-group');
    await group.evaluate(node => node.setAttribute('disabled', ''));
    await expect(page.locator('jp-radio:not([disabled])')).toHaveCount(0);
    await expect(group).toHaveAttribute('aria-disabled', 'true');

    await group.evaluate(node => node.removeAttribute('disabled'));
    await expect(page.locator('jp-radio[disabled]')).toHaveCount(0);
  });

  test('should propagate the name and aria-invalid attributes', async ({
    page
  }) => {
    const group = page.locator('jp-radio-group');
    await expect(page.locator('jp-radio[aria-invalid="false"]')).toHaveCount(9);

    await group.evaluate(node => {
      node.setAttribute('name', 'fruit');
      node.setAttribute('aria-invalid', 'true');
    });
    await expect(page.locator('jp-radio[name="fruit"]')).toHaveCount(9);
    await expect(page.locator('jp-radio[aria-invalid="true"]')).toHaveCount(9);
  });

  test('should keep the selection consistent after being reattached', async ({
    page
  }) => {
    const group = page.locator('jp-radio-group');
    await page.locator('jp-radio[value="oranges"]').click();
    await group.evaluate(node => {
      const parent = node.parentElement as HTMLElement;
      node.remove();
      parent.appendChild(node);
    });

    await page.locator('jp-radio[value="kiwi"]').click();
    await expect(group).toHaveAttribute('value', 'kiwi');
    await expect(page.locator('jp-radio[aria-checked="true"]')).toHaveCount(1);
  });

  test('should not loop when the focused radio is removed and the others are disabled', async ({
    page
  }) => {
    await page.locator('jp-radio[value="apples"]').click();
    const group = page.locator('jp-radio-group');
    await group.evaluate(node => {
      node.querySelector('jp-radio[value="apples"]')?.remove();
      node.querySelectorAll('jp-radio').forEach(radio => {
        (radio as any).disabled = true;
      });
    });

    // Would freeze the page if the navigation loops forever.
    await group.evaluate(node => {
      for (const key of ['ArrowRight', 'ArrowLeft']) {
        node.dispatchEvent(
          new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
        );
      }
    });
    await expect(page.locator('jp-radio[aria-checked="true"]')).toHaveCount(0);
  });
});
