// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { Radio as jpRadioType } from './index.js';
import { test, expect } from '../utilities/storybook/playwright.js';

type jpRadio = HTMLElement & jpRadioType;

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio--default');

  expect(await page.locator('jp-radio').screenshot()).toMatchSnapshot(
    'radio-default.png'
  );
});

test('Checked', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio--with-checked');

  expect(await page.locator('jp-radio').screenshot()).toMatchSnapshot(
    'radio-checked.png'
  );
});

test('Disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio--with-disabled');

  expect(await page.locator('jp-radio').screenshot()).toMatchSnapshot(
    'radio-disabled.png'
  );
});

test('Read-only', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio--with-read-only');

  expect(await page.locator('jp-radio').screenshot()).toMatchSnapshot(
    'radio-read-only.png'
  );
});

test('Error', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio--with-error');

  expect(await page.locator('jp-radio').screenshot()).toMatchSnapshot(
    'radio-error.png'
  );
});

test.describe('jpRadio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-radio--default');

    await page.evaluate(() => {
      document.body.innerHTML = `<form>
        <jp-radio name="fruit" value="apple">Apple</jp-radio>
      </form>`;
    });
  });

  test('should have the radio role and ARIA state', async ({ page }) => {
    const element = page.locator('jp-radio');
    await expect(element).toHaveAttribute('role', 'radio');
    await expect(element).toHaveAttribute('aria-checked', 'false');
    await expect(element).toHaveAttribute('tabindex', '0');
  });

  test('should be checked on click but not unchecked', async ({ page }) => {
    const element = page.locator('jp-radio');
    await page.evaluate(() => {
      (window as any).changes = 0;
      (document.querySelector('form') as HTMLFormElement).addEventListener(
        'change',
        () => (window as any).changes++
      );
    });
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'true');
    expect(await element.evaluate(node => (node as jpRadio).checked)).toEqual(
      true
    );
    expect(await page.evaluate(() => (window as any).changes)).toEqual(1);
  });

  test('should be checked with the space key', async ({ page }) => {
    const element = page.locator('jp-radio');
    await element.focus();
    await page.keyboard.press('Space');
    await expect(element).toHaveAttribute('aria-checked', 'true');
  });

  test('should not be checked when readonly or disabled', async ({ page }) => {
    const element = page.locator('jp-radio');
    await element.evaluate(node => node.setAttribute('readonly', ''));
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'false');
    await element.evaluate(node => {
      node.removeAttribute('readonly');
      node.setAttribute('disabled', '');
    });
    await element.click({ force: true });
    await expect(element).toHaveAttribute('aria-checked', 'false');
  });

  test('should submit its value when checked', async ({ page }) => {
    const element = page.locator('jp-radio');
    const formValue = () =>
      page.evaluate(() =>
        new FormData(document.querySelector('form') as HTMLFormElement).get(
          'fruit'
        )
      );
    expect(await formValue()).toBeNull();
    await element.click();
    expect(await formValue()).toEqual('apple');
  });

  test('should follow the checked attribute until changed', async ({
    page
  }) => {
    const element = page.locator('jp-radio');
    await element.evaluate(node => node.setAttribute('checked', ''));
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await element.evaluate(node => {
      (node as jpRadio).checked = false;
      node.removeAttribute('checked');
      node.setAttribute('checked', '');
    });
    await expect(element).toHaveAttribute('aria-checked', 'false');
    await page.evaluate(() =>
      (document.querySelector('form') as HTMLFormElement).reset()
    );
    await expect(element).toHaveAttribute('aria-checked', 'true');
  });
});

test.describe('jpRadio in a radio group', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-radio--default');

    await page.evaluate(() => {
      document.body.innerHTML = `<form>
        <jp-radio-group name="fruit">
          <jp-radio value="apple">Apple</jp-radio>
          <jp-radio value="banana" checked>Banana</jp-radio>
          <jp-radio value="cherry">Cherry</jp-radio>
        </jp-radio-group>
      </form>`;
    });
  });

  test('should let the group manage the checked state and tabindex', async ({
    page
  }) => {
    const radios = page.locator('jp-radio');
    await expect(radios.nth(0)).toHaveAttribute('aria-checked', 'false');
    await expect(radios.nth(1)).toHaveAttribute('aria-checked', 'true');
    await expect(radios.nth(2)).toHaveAttribute('aria-checked', 'false');
    await expect(radios.nth(0)).toHaveAttribute('tabindex', '-1');
    await expect(radios.nth(1)).toHaveAttribute('tabindex', '0');
    await expect(radios.nth(2)).toHaveAttribute('tabindex', '-1');
    await expect(radios.nth(0)).toHaveAttribute('name', 'fruit');
  });

  test('should uncheck the other radios on click', async ({ page }) => {
    const radios = page.locator('jp-radio');
    await radios.nth(2).click();
    await expect(radios.nth(1)).toHaveAttribute('aria-checked', 'false');
    await expect(radios.nth(2)).toHaveAttribute('aria-checked', 'true');
    expect(
      await page.evaluate(() =>
        new FormData(document.querySelector('form') as HTMLFormElement).getAll(
          'fruit'
        )
      )
    ).toEqual(['cherry']);
  });

  test('should move the selection with the arrow keys', async ({ page }) => {
    const radios = page.locator('jp-radio');
    await radios.nth(1).focus();
    await page.keyboard.press('ArrowDown');
    await expect(radios.nth(2)).toHaveAttribute('aria-checked', 'true');
    await expect(radios.nth(1)).toHaveAttribute('aria-checked', 'false');
    await expect(radios.nth(2)).toBeFocused();
    expect(
      await page.evaluate(
        () => (document.querySelector('jp-radio-group') as any).value
      )
    ).toEqual('cherry');
  });
});
