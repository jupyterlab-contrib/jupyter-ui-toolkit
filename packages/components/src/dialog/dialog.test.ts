// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test.skip('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-dialog--default');

  expect(await page.locator('jp-dialog').screenshot()).toMatchSnapshot(
    'dialog-default.png'
  );
});

test.describe('Dialog behavior', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-dialog--default');
    // The host has no size, its content has a fixed position.
    await page.locator('jp-dialog').waitFor({ state: 'attached' });
  });

  test('should render a modal dialog by default', async ({ page }) => {
    const dialog = page.locator('jp-dialog');
    await expect(dialog).toHaveAttribute('modal', '');
    await expect(dialog.locator('.overlay')).toHaveCount(1);
    await expect(dialog.locator('[role="dialog"]')).toHaveAttribute(
      'aria-modal',
      'true'
    );
  });

  test('should not render the overlay if not modal', async ({ page }) => {
    const dialog = page.locator('jp-dialog');
    await dialog.evaluate(node => node.setAttribute('modal', 'false'));
    await expect(dialog.locator('.overlay')).toHaveCount(0);
    await expect(dialog.locator('[role="dialog"]')).toHaveAttribute(
      'aria-modal',
      'false'
    );
  });

  test('should forward the ARIA attributes to the dialog element', async ({
    page
  }) => {
    const dialog = page.locator('jp-dialog');
    await dialog.evaluate(node => node.setAttribute('aria-label', 'My dialog'));
    await expect(dialog.locator('[role="dialog"]')).toHaveAttribute(
      'aria-label',
      'My dialog'
    );
  });

  test('should emit dismiss and cancel when pressing Escape', async ({
    page
  }) => {
    const dialog = page.locator('jp-dialog');
    await dialog.evaluate(node => {
      (window as any).events = [];
      for (const type of ['dismiss', 'cancel']) {
        node.addEventListener(type, () => (window as any).events.push(type));
      }
    });

    await page.keyboard.press('Escape');

    expect(await page.evaluate(() => (window as any).events)).toEqual([
      'dismiss',
      'cancel'
    ]);
  });

  test('should emit dismiss when clicking the overlay', async ({ page }) => {
    const dialog = page.locator('jp-dialog');
    await dialog.evaluate(node => {
      (window as any).dismissed = 0;
      node.addEventListener('dismiss', () => (window as any).dismissed++);
    });

    await page.mouse.click(5, 5);

    expect(await page.evaluate(() => (window as any).dismissed)).toBe(1);
  });

  test('should hide and show the dialog', async ({ page }) => {
    const dialog = page.locator('jp-dialog');
    await dialog.evaluate(node => {
      (window as any).closeCount = 0;
      node.addEventListener('close', () => (window as any).closeCount++);
    });

    await dialog.evaluate(node => (node as any).hide());
    await expect(dialog).toHaveAttribute('hidden', '');
    await expect(dialog.locator('[role="dialog"]')).toBeHidden();
    expect(await page.evaluate(() => (window as any).closeCount)).toBe(1);

    await dialog.evaluate(node => (node as any).show());
    await expect(dialog).not.toHaveAttribute('hidden');
    await expect(dialog.locator('[role="dialog"]')).toBeVisible();
  });

  test('should not trap the focus if trap-focus is false', async ({ page }) => {
    await page.evaluate(() => {
      document.body.innerHTML = `<button id="outside">Outside</button>
        <jp-dialog trap-focus="false"><button id="inside">Inside</button></jp-dialog>`;
    });

    await page.locator('#outside').focus();
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => document.activeElement?.id)).toEqual(
      'outside'
    );
  });

  test('should trap the focus and handle Escape after being reattached', async ({
    page
  }) => {
    const dialog = page.locator('jp-dialog');
    await dialog.evaluate(node => {
      (window as any).dismissed = 0;
      node.addEventListener('dismiss', () => (window as any).dismissed++);
      const outside = document.createElement('button');
      outside.id = 'outside';
      document.body.appendChild(outside);

      const parent = node.parentElement as HTMLElement;
      node.remove();
      // The listeners on the document must be removed while detached.
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      (window as any).dismissedWhileDetached = (window as any).dismissed;
      parent.appendChild(node);
    });
    expect(
      await page.evaluate(() => (window as any).dismissedWhileDetached)
    ).toBe(0);

    const focusedText = () =>
      page.evaluate(() => document.activeElement?.textContent);
    await expect.poll(focusedText).toEqual('Cancel');
    // Focusing outside of the dialog brings the focus back to it.
    await page.locator('#outside').focus();
    await expect.poll(focusedText).toEqual('Cancel');

    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => (window as any).dismissed)).toBe(1);
  });

  test('should stay hidden when reattached', async ({ page }) => {
    const dialog = page.locator('jp-dialog');
    await dialog.evaluate(async node => {
      const outside = document.createElement('button');
      outside.id = 'outside';
      document.body.appendChild(outside);

      (node as any).hide();
      await (node as any).updateComplete;
      const parent = node.parentElement as HTMLElement;
      node.remove();
      parent.appendChild(node);
    });

    await expect(dialog).toHaveAttribute('hidden', '');
    await expect(dialog.locator('[role="dialog"]')).toBeHidden();
    // The focus is not trapped by the hidden dialog.
    await page.locator('#outside').focus();
    await expect(page.locator('#outside')).toBeFocused();

    await dialog.evaluate(node => (node as any).show());
    await expect(dialog.locator('[role="dialog"]')).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => document.activeElement?.textContent))
      .toEqual('Cancel');
  });
});

test('should trap the focus between Lit components', async ({ page }) => {
  await page.goto('/iframe.html?id=components-dialog--default');
  await page.locator('jp-dialog').waitFor({ state: 'attached' });

  const focusedText = () =>
    page.evaluate(() => document.activeElement?.textContent);

  await expect.poll(focusedText).toEqual('Cancel');
  await page.keyboard.press('Tab');
  await expect.poll(focusedText).toEqual('Ok');
  await page.keyboard.press('Tab');
  await expect.poll(focusedText).toEqual('Cancel');
  await page.keyboard.press('Shift+Tab');
  await expect.poll(focusedText).toEqual('Ok');
});
