// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { Page } from '@playwright/test';
import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--default');

  expect(await page.locator('jp-tabs').screenshot()).toMatchSnapshot(
    'tabs-default.png'
  );
});

test('Vertical', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--vertical');

  expect(await page.locator('jp-tabs').screenshot()).toMatchSnapshot(
    'tabs-vertical.png'
  );
});

test('Without Indicator', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--without-indicator');

  expect(await page.locator('jp-tabs').screenshot()).toMatchSnapshot(
    'tabs-without-indicator.png'
  );
});

test('should assign the tab panels to the tabs', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--default');

  const panels = page.locator('jp-tab-panel');
  await expect(panels.first()).toHaveAttribute('role', 'tabpanel');
  await expect(panels.first()).toHaveAttribute('slot', 'tabpanel');
  await expect(panels.first()).toBeVisible();
  await expect(panels.nth(1)).toBeHidden();
});

test.describe('Tabs behavior', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-tabs--default');
    await expect(page.locator('jp-tab').first()).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  /**
   * Check that a tab is the only active one, and that only its panel is visible.
   */
  const expectActive = async (page: Page, index: number) => {
    const tabs = page.locator('jp-tab');
    const panels = page.locator('jp-tab-panel');
    const id = (await tabs.nth(index).getAttribute('id')) as string;
    await expect(page.locator('jp-tabs')).toHaveAttribute('activeid', id);
    await expect(page.locator('jp-tab[aria-selected="true"]')).toHaveCount(1);
    await expect(page.locator('jp-tab[tabindex="0"]')).toHaveCount(1);
    await expect(tabs.nth(index)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(index)).toHaveAttribute('tabindex', '0');
    await expect(page.locator('jp-tab-panel:not([hidden])')).toHaveCount(1);
    await expect(panels.nth(index)).toBeVisible();
  };

  test('should link the tabs and the panels', async ({ page }) => {
    const tab = page.locator('jp-tab').nth(1);
    const panel = page.locator('jp-tab-panel').nth(1);
    await expect(tab).toHaveAttribute('role', 'tab');
    await expect(tab).toHaveAttribute('slot', 'tab');
    await expect(tab).toHaveAttribute('aria-disabled', 'false');
    await expect(tab).toHaveAttribute('aria-controls', 'TabPanelTwo');
    await expect(panel).toHaveAttribute('aria-labelledby', 'TabTwo');
  });

  test('should generate the missing ids', async ({ page }) => {
    await page.evaluate(() => {
      document.body.innerHTML = `<jp-tabs>
        <jp-tab>One</jp-tab><jp-tab>Two</jp-tab>
        <jp-tab-panel>One</jp-tab-panel><jp-tab-panel>Two</jp-tab-panel>
      </jp-tabs>`;
    });
    await expectActive(page, 0);
    const tab = page.locator('jp-tab').nth(1);
    const panel = page.locator('jp-tab-panel').nth(1);
    const tabId = (await tab.getAttribute('id')) as string;
    const panelId = (await panel.getAttribute('id')) as string;
    expect(tabId).toBeTruthy();
    expect(panelId).toBeTruthy();
    await expect(tab).toHaveAttribute('aria-controls', panelId);
    await expect(panel).toHaveAttribute('aria-labelledby', tabId);
  });

  test('should activate the initial active id', async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-tabs--default&args=activeid:Two'
    );
    await expectActive(page, 1);
  });

  test('should activate a tab on click', async ({ page }) => {
    await page.locator('jp-tabs').evaluate(node => {
      (window as any).changes = [];
      node.addEventListener('change', event => {
        // The state must be up to date when the event is emitted.
        (window as any).changes.push([
          (event as CustomEvent).detail.id,
          (node as any).activeid,
          (node as any).activetab.id,
          node.querySelector('jp-tab-panel:not([hidden])')?.id
        ]);
      });
    });

    await page.locator('jp-tab').nth(1).click();
    await expectActive(page, 1);
    await expect(page.locator('jp-tab').nth(1)).toBeFocused();
    // Clicking on the active tab does not emit the event.
    await page.locator('jp-tab').nth(1).click();

    expect(await page.evaluate(() => (window as any).changes)).toEqual([
      ['TabTwo', 'TabTwo', 'TabTwo', 'TabPanelTwo']
    ]);
  });

  test('should not emit change when setting the active id', async ({
    page
  }) => {
    await page.locator('jp-tabs').evaluate(node => {
      (window as any).changeCount = 0;
      node.addEventListener('change', () => (window as any).changeCount++);
      (node as any).activeid = 'TabThree';
    });
    await expectActive(page, 2);
    expect(await page.evaluate(() => (window as any).changeCount)).toBe(0);
  });

  test('should navigate with the keyboard', async ({ page }) => {
    await page.locator('jp-tab').first().focus();
    for (const [key, index] of [
      ['ArrowRight', 1],
      ['ArrowDown', 1],
      ['End', 2],
      ['ArrowRight', 0],
      ['ArrowLeft', 2],
      ['Home', 0]
    ] as [string, number][]) {
      await page.keyboard.press(key);
      await expectActive(page, index);
      await expect(page.locator('jp-tab').nth(index)).toBeFocused();
    }
  });

  test('should navigate with the keyboard when vertical', async ({ page }) => {
    await page
      .locator('jp-tabs')
      .evaluate(node => node.setAttribute('orientation', 'vertical'));
    await expect(page.locator('jp-tab').first()).toHaveClass('vertical');

    await page.locator('jp-tab').first().focus();
    await page.keyboard.press('ArrowRight');
    await expectActive(page, 0);
    await page.keyboard.press('ArrowDown');
    await expectActive(page, 1);
    await page.keyboard.press('ArrowUp');
    await expectActive(page, 0);
  });

  test('should skip the disabled and hidden tabs', async ({ page }) => {
    const tabs = page.locator('jp-tab');
    await tabs.nth(1).evaluate(node => ((node as any).disabled = true));
    await expect(tabs.nth(1)).toHaveAttribute('aria-disabled', 'true');

    await tabs.nth(1).click({ force: true });
    await expectActive(page, 0);
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    await expectActive(page, 2);

    await tabs.first().evaluate(node => node.setAttribute('hidden', ''));
    // There is no other tab to activate.
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Home');
    await expectActive(page, 2);
  });

  test('should expose the orientation of the tablist', async ({ page }) => {
    const tablist = page.locator('jp-tabs [role="tablist"]');
    await expect(tablist).toHaveAttribute('aria-orientation', 'horizontal');
    await page
      .locator('jp-tabs')
      .evaluate(node => node.setAttribute('orientation', 'vertical'));
    await expect(tablist).toHaveAttribute('aria-orientation', 'vertical');
  });

  for (const attribute of ['disabled', 'hidden']) {
    test(`should activate the first available tab if the first one is ${attribute}`, async ({
      page
    }) => {
      await page.evaluate(attribute => {
        document.body.innerHTML = `<button id="before">Before</button>
        <jp-tabs>
          <jp-tab ${attribute}>One</jp-tab><jp-tab>Two</jp-tab>
          <jp-tab-panel>One</jp-tab-panel><jp-tab-panel>Two</jp-tab-panel>
        </jp-tabs>`;
      }, attribute);
      await expectActive(page, 1);

      // The tabs can be reached with the keyboard.
      await page.locator('#before').focus();
      await page.keyboard.press('Tab');
      await expect(page.locator('jp-tab').nth(1)).toBeFocused();
    });
  }

  test('should not activate a disabled tab with the active id', async ({
    page
  }) => {
    await page
      .locator('jp-tab')
      .nth(1)
      .evaluate(node => ((node as any).disabled = true));
    await expect(page.locator('jp-tab').nth(1)).toHaveAttribute(
      'aria-disabled',
      'true'
    );
    await page.locator('jp-tabs').evaluate(node => {
      (window as any).changeCount = 0;
      node.addEventListener('change', () => (window as any).changeCount++);
      (node as any).activeid = 'TabTwo';
    });
    await expectActive(page, 0);
    expect(await page.evaluate(() => (window as any).changeCount)).toBe(0);
  });

  test('should align the indicator with the active tab', async ({ page }) => {
    const box = async (selector: string) =>
      (await page.locator(selector).boundingBox()) ?? { x: NaN, y: NaN };
    await page.locator('jp-tab').nth(2).click();
    await expect
      .poll(async () => (await box('jp-tabs .activeIndicator')).x)
      .toBeCloseTo((await box('#TabThree')).x, 0);

    // The horizontal position must not be kept in the vertical orientation.
    await page
      .locator('jp-tabs')
      .evaluate(node => node.setAttribute('orientation', 'vertical'));
    await expect(page.locator('#TabThree')).toHaveClass('vertical');
    const indicator = await box('jp-tabs .activeIndicator');
    const tab = await box('#TabThree');
    expect(indicator.y).toBeCloseTo(tab.y, 0);
    expect(indicator.x).toBeLessThan(tab.x);

    await page
      .locator('jp-tabs')
      .evaluate(node => ((node as any).activeindicator = false));
    await expect(page.locator('jp-tabs .activeIndicator')).toHaveCount(0);
  });

  test('should update when adding and removing tabs', async ({ page }) => {
    await page.locator('jp-tabs').evaluate(node => {
      node.insertAdjacentHTML(
        'beforeend',
        `<jp-tab id="TabFour">Tab four</jp-tab>
        <jp-tab-panel id="TabPanelFour">Tab four content</jp-tab-panel>`
      );
    });
    await expect(page.locator('#TabFour')).toHaveAttribute(
      'aria-controls',
      'TabPanelFour'
    );
    await page.locator('#TabFour').click();
    await expectActive(page, 3);

    // The first tab is activated when the active one is removed.
    await page.evaluate(() => {
      document.querySelector('#TabFour')?.remove();
      document.querySelector('#TabPanelFour')?.remove();
    });
    await expectActive(page, 0);
  });

  test('should keep the state and the interactions when reattached', async ({
    page
  }) => {
    await page.locator('jp-tab').nth(1).click();
    await page.locator('jp-tabs').evaluate(async node => {
      (window as any).changeCount = 0;
      node.addEventListener('change', () => (window as any).changeCount++);
      const parent = node.parentElement as HTMLElement;
      node.remove();
      parent.appendChild(node);
      await new Promise(resolve => requestAnimationFrame(resolve));
    });
    await expectActive(page, 1);

    await page.locator('jp-tab').nth(2).click();
    await expectActive(page, 2);
    await page.keyboard.press('ArrowLeft');
    await expectActive(page, 1);
    expect(await page.evaluate(() => (window as any).changeCount)).toBe(2);
  });
});
