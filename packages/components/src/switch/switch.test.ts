// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { Switch as jpSwitchType } from './index.js';
import { test, expect } from '../utilities/storybook/playwright.js';

type jpSwitch = HTMLElement & jpSwitchType;

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-switch--default');

  expect(await page.locator('jp-switch').screenshot()).toMatchSnapshot(
    'switch-default.png'
  );
});

test('Checked', async ({ page }) => {
  await page.goto('/iframe.html?id=components-switch--with-checked');

  expect(await page.locator('jp-switch').screenshot()).toMatchSnapshot(
    'switch-with-checked.png'
  );
});

test('Disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-switch--with-disabled');

  expect(await page.locator('jp-switch').screenshot()).toMatchSnapshot(
    'switch-disabled.png'
  );
});

test('With Messages', async ({ page }) => {
  await page.goto('/iframe.html?id=components-switch--with-messages');

  expect(await page.locator('jp-switch').screenshot()).toMatchSnapshot(
    'switch-with-messages.png'
  );
});

test('Error', async ({ page }) => {
  await page.goto('/iframe.html?id=components-switch--with-error');

  expect(await page.locator('jp-switch').screenshot()).toMatchSnapshot(
    'switch-error.png'
  );
});

test.describe('jpSwitch', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-switch--default');

    await page.evaluate(() => {
      document.body.innerHTML = `<form>
        <jp-switch name="toggle" checked>Label</jp-switch>
      </form>`;
    });
  });

  test('should have the switch role and ARIA state', async ({ page }) => {
    const element = page.locator('jp-switch');
    await expect(element).toHaveAttribute('role', 'switch');
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await expect(element).toHaveAttribute('tabindex', '0');
  });

  test('should toggle on click and emit change', async ({ page }) => {
    const element = page.locator('jp-switch');
    await page.evaluate(() => {
      (window as any).changes = 0;
      (document.querySelector('form') as HTMLFormElement).addEventListener(
        'change',
        () => (window as any).changes++
      );
    });
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'false');
    expect(await element.evaluate(node => (node as jpSwitch).checked)).toEqual(
      false
    );
    expect(await page.evaluate(() => (window as any).changes)).toEqual(1);
  });

  test('should toggle with the keyboard', async ({ page }) => {
    const element = page.locator('jp-switch');
    await element.focus();
    await page.keyboard.press('Space');
    await expect(element).toHaveAttribute('aria-checked', 'false');
    await page.keyboard.press('Enter');
    await expect(element).toHaveAttribute('aria-checked', 'true');
  });

  test('should not toggle when readonly or disabled', async ({ page }) => {
    const element = page.locator('jp-switch');
    await element.evaluate(node => node.setAttribute('readonly', ''));
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await element.evaluate(node => {
      node.removeAttribute('readonly');
      node.setAttribute('disabled', '');
    });
    await element.click({ force: true });
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await expect(element).not.toHaveAttribute('tabindex');
  });

  test('should submit its value when checked', async ({ page }) => {
    const element = page.locator('jp-switch');
    const formValue = () =>
      page.evaluate(() =>
        new FormData(document.querySelector('form') as HTMLFormElement).get(
          'toggle'
        )
      );
    expect(await formValue()).toEqual('on');
    await element.click();
    expect(await formValue()).toBeNull();
  });

  test('should reset to the checked attribute', async ({ page }) => {
    const element = page.locator('jp-switch');
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'false');
    await page.evaluate(() =>
      (document.querySelector('form') as HTMLFormElement).reset()
    );
    await expect(element).toHaveAttribute('aria-checked', 'true');
  });

  test('should be invalid when required and unchecked', async ({ page }) => {
    const element = page.locator('jp-switch');
    await element.evaluate(node => node.setAttribute('required', ''));
    expect(
      await element.evaluate(node => (node as jpSwitch).checkValidity())
    ).toEqual(true);
    await element.click();
    expect(
      await element.evaluate(node => (node as jpSwitch).validity.valueMissing)
    ).toEqual(true);
  });
});
