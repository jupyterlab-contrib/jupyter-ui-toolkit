// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { Page } from '@playwright/test';
import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tree-view--default');

  expect(await page.locator('jp-tree-view').screenshot()).toMatchSnapshot(
    'tree-view-default.png'
  );
});

test.describe('Tree view behavior', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-tree-view--default');
    await expect(page.locator('jp-tree-item').first()).toHaveAttribute(
      'role',
      'treeitem'
    );
    await page.evaluate(() => {
      document.body.innerHTML = `<button id="before">Before</button>
      <jp-tree-view>
        <jp-tree-item id="a">A
          <jp-tree-item id="a1">A1
            <jp-tree-item id="a1x">A1x</jp-tree-item>
          </jp-tree-item>
          <jp-tree-item id="a2">A2</jp-tree-item>
        </jp-tree-item>
        <jp-tree-item id="b" disabled>B</jp-tree-item>
        <jp-tree-item id="c"><span id="label">C</span></jp-tree-item>
      </jp-tree-view>
      <button id="after">After</button>`;
      (window as any).events = [];
      for (const type of ['selected-change', 'expanded-change']) {
        (document.querySelector('jp-tree-view') as Element).addEventListener(
          type,
          e => {
            const item = e.target as any;
            (window as any).events.push([
              type,
              item.id,
              type === 'selected-change' ? item.selected : item.expanded,
              (e as CustomEvent).detail === item
            ]);
          }
        );
      }
    });
    await expect(page.locator('#a')).toHaveClass(/nested/);
  });

  const expectSelected = async (page: Page, id: string) => {
    await expect(page.locator('jp-tree-item[selected]')).toHaveCount(1);
    await expect(page.locator(`#${id}`)).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(
      await page
        .locator('jp-tree-view')
        .evaluate(node => (node as any).currentSelected?.id)
    ).toBe(id);
  };

  const getEvents = (page: Page) =>
    page.evaluate(() => (window as any).events.splice(0));

  const button = (page: Page, id: string) =>
    page.locator(`#${id} > .positioning-region .expand-collapse-button`);

  test('should set the ARIA attributes', async ({ page }) => {
    await expect(page.locator('jp-tree-view')).toHaveAttribute('role', 'tree');
    await expect(page.locator('jp-tree-view')).toHaveAttribute('tabindex', '0');
    await expect(page.locator('#a')).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#a')).toHaveAttribute('tabindex', '-1');
    await expect(page.locator('#a')).not.toHaveAttribute('slot');
    await expect(page.locator('#a1')).toHaveAttribute('slot', 'item');
    await expect(page.locator('#b')).not.toHaveAttribute('aria-expanded');
    await expect(page.locator('#b')).toHaveAttribute('aria-disabled', 'true');
    // The initial state does not emit any event.
    expect(await getEvents(page)).toEqual([]);
  });

  test('should select a single item on click', async ({ page }) => {
    await page.locator('#a').click();
    await expectSelected(page, 'a');
    // Clicking on the content of an item selects the item.
    await page.locator('#label').click();
    await expectSelected(page, 'c');
    await expect(page.locator('#a')).toHaveAttribute('aria-selected', 'false');
    // Clicking again does not unselect the item.
    await page.locator('#label').click();
    await expectSelected(page, 'c');
    // A disabled item cannot be selected.
    await page.locator('#b').click({ force: true });
    await expectSelected(page, 'c');

    const events = await getEvents(page);
    expect(events).toHaveLength(3);
    expect(events).toEqual(
      expect.arrayContaining([
        ['selected-change', 'a', true, true],
        ['selected-change', 'a', false, true],
        ['selected-change', 'c', true, true]
      ])
    );
  });

  test('should expand without selecting on button click', async ({ page }) => {
    await expect(page.locator('#a2')).toBeHidden();
    await button(page, 'a').click();
    await expect(page.locator('#a')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#a')).toHaveAttribute('expanded', '');
    await expect(page.locator('#a2')).toBeVisible();
    await expect(page.locator('#a1x')).toBeHidden();
    await button(page, 'a').click();
    await expect(page.locator('#a')).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#a2')).toBeHidden();

    await expect(page.locator('jp-tree-item[selected]')).toHaveCount(0);
    expect(await getEvents(page)).toEqual([
      ['expanded-change', 'a', true, true],
      ['expanded-change', 'a', false, true]
    ]);
  });

  test('should not expand a disabled item', async ({ page }) => {
    await page.locator('#a').evaluate(node => ((node as any).disabled = true));
    await button(page, 'a').click({ force: true });
    await expect(page.locator('#a')).toHaveAttribute('aria-expanded', 'false');
    expect(await getEvents(page)).toEqual([]);
  });

  test('should emit the events synchronously', async ({ page }) => {
    const events = await page.evaluate(() => {
      const item = document.querySelector('#a') as any;
      item.selected = true;
      item.expanded = true;
      item.expanded = true;
      return (window as any).events;
    });
    expect(events).toEqual([
      ['selected-change', 'a', true, true],
      ['expanded-change', 'a', true, true]
    ]);
  });

  test('should navigate with the keyboard', async ({ page }) => {
    await page.locator('#before').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('#a')).toBeFocused();
    for (const [key, id] of [
      ['ArrowRight', 'a'], // expand
      ['ArrowRight', 'a1'],
      ['ArrowRight', 'a1'], // expand
      ['ArrowDown', 'a1x'],
      ['ArrowRight', 'a1x'],
      ['ArrowDown', 'a2'],
      ['ArrowDown', 'b'],
      ['End', 'c'],
      ['ArrowDown', 'c'],
      ['Home', 'a'],
      ['ArrowUp', 'a'],
      ['ArrowDown', 'a1'],
      ['ArrowLeft', 'a1'], // collapse
      ['ArrowDown', 'a2'],
      ['ArrowLeft', 'a'],
      ['ArrowLeft', 'a'], // collapse
      ['ArrowDown', 'b']
    ]) {
      await page.keyboard.press(key);
      await expect(page.locator(`#${id}`)).toBeFocused();
    }
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await expectSelected(page, 'c');

    // The tree is a single tab stop, and restores the last focused item.
    await expect(page.locator('jp-tree-view')).toHaveAttribute(
      'tabindex',
      '-1'
    );
    await page.keyboard.press('Tab');
    await expect(page.locator('#after')).toBeFocused();
    await expect(page.locator('jp-tree-view')).toHaveAttribute('tabindex', '0');
    await page.keyboard.press('Shift+Tab');
    await expect(page.locator('#c')).toBeFocused();
  });

  test('should leave the tree with Shift+Tab from a nested item', async ({
    page
  }) => {
    await button(page, 'a').click();
    await page.locator('#a2').click();
    await expect(page.locator('#a2')).toHaveAttribute('tabindex', '0');
    await expect(page.locator('#a')).toHaveAttribute('tabindex', '-1');
    await page.keyboard.press('Shift+Tab');
    await expect(page.locator('#before')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#a2')).toBeFocused();
  });

  test('should not expand nor collapse a disabled item with the keyboard', async ({
    page
  }) => {
    const item = page.locator('#a');
    await item.evaluate(node => ((node as any).disabled = true));
    await item.focus();
    await page.keyboard.press('ArrowRight');
    await expect(item).toHaveAttribute('aria-expanded', 'false');
    await expect(item).toBeFocused();

    await item.evaluate(node => ((node as any).expanded = true));
    await expect(page.locator('#a1')).toBeVisible();
    await getEvents(page);
    // The focus can still move to the nested items and back.
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#a1')).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(item).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(item).toHaveAttribute('aria-expanded', 'true');
    expect(await getEvents(page)).toEqual([]);
  });

  test('should not handle the keys of the controls in the items', async ({
    page
  }) => {
    await page.locator('#c').evaluate(node => {
      node.insertAdjacentHTML(
        'beforeend',
        `<input id="input" value="text" />
        <jp-button id="button" slot="end">Button</jp-button>`
      );
      (window as any).clickCount = 0;
      node.querySelector('#button')?.addEventListener('click', event => {
        (window as any).clickCount++;
        event.stopPropagation();
      });
    });
    await page.locator('#button').focus();
    await page.keyboard.press('Enter');
    await expect
      .poll(() => page.evaluate(() => (window as any).clickCount))
      .toBe(1);
    // The item is not selected, as the click is handled by the button.
    await expect(page.locator('jp-tree-item[selected]')).toHaveCount(0);

    await page.locator('#input').focus();
    await page.keyboard.press('Home');
    await page.keyboard.type('my ');
    await expect(page.locator('#input')).toBeFocused();
    await expect(page.locator('#input')).toHaveValue('my text');
  });

  test('should update when adding and removing nested items', async ({
    page
  }) => {
    await expect(button(page, 'c')).toHaveCount(0);
    await page.locator('#c').evaluate(node => {
      node.insertAdjacentHTML(
        'beforeend',
        '<jp-tree-item id="c1">C1</jp-tree-item>'
      );
    });
    await expect(page.locator('#c')).toHaveAttribute('aria-expanded', 'false');
    await button(page, 'c').click();
    await expect(page.locator('#c1')).toBeVisible();
    await expect(page.locator('#c1')).toHaveClass(/nested/);

    await page.locator('#c1').evaluate(node => node.remove());
    await expect(button(page, 'c')).toHaveCount(0);
    await expect(page.locator('#c')).not.toHaveAttribute('aria-expanded');
  });

  test('should use the initially selected item', async ({ page }) => {
    await page.evaluate(() => {
      document.body.innerHTML = `<button id="before">Before</button>
      <jp-tree-view>
        <jp-tree-item id="a">A</jp-tree-item>
        <jp-tree-item id="b" selected>B</jp-tree-item>
      </jp-tree-view>`;
    });
    await expectSelected(page, 'b');
    // The items are not nested.
    await expect(page.locator('.nested')).toHaveCount(0);
    await page.locator('#before').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('#b')).toBeFocused();
    await page.locator('#a').click();
    await expectSelected(page, 'a');
  });

  test('should keep the state and the interactions when reattached', async ({
    page
  }) => {
    await button(page, 'a').click();
    await page.locator('#a2').click();
    await getEvents(page);
    await page.locator('jp-tree-view').evaluate(async node => {
      const parent = node.parentElement as HTMLElement;
      node.remove();
      await new Promise(resolve => requestAnimationFrame(resolve));
      parent.appendChild(node);
      await new Promise(resolve => requestAnimationFrame(resolve));
    });
    await expect(page.locator('#a')).toHaveAttribute('aria-expanded', 'true');
    await expectSelected(page, 'a2');
    await expect(page.locator('jp-tree-view')).toHaveAttribute('tabindex', '0');
    expect(await getEvents(page)).toEqual([]);

    await page.locator('#label').click();
    await expectSelected(page, 'c');
    await page.keyboard.press('Home');
    await expect(page.locator('#a')).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(page.locator('#a')).toHaveAttribute('aria-expanded', 'false');
    expect(await getEvents(page)).toHaveLength(3);
  });

  test('should update the slot of a moved item', async ({ page }) => {
    await page
      .locator('#a2')
      .evaluate(node =>
        (document.querySelector('jp-tree-view') as Element).append(node)
      );
    await expect(page.locator('#a2')).not.toHaveAttribute('slot');
    await expect(page.locator('#a2')).toBeVisible();
    await page
      .locator('#a2')
      .evaluate(node => (document.querySelector('#a') as Element).append(node));
    await expect(page.locator('#a2')).toHaveAttribute('slot', 'item');
    await expect(page.locator('#a2')).toBeHidden();
  });

  test('should support false as attribute value', async ({ page }) => {
    await page.evaluate(() => {
      document.body.innerHTML = `<jp-tree-item id="a" expanded="false" selected="false" disabled="false">A
        <jp-tree-item id="a1">A1</jp-tree-item>
      </jp-tree-item>`;
    });
    const item = page.locator('#a');
    await expect(item).toHaveAttribute('aria-expanded', 'false');
    await expect(item).toHaveAttribute('aria-selected', 'false');
    await expect(item).toHaveAttribute('aria-disabled', 'false');
    await expect(page.locator('#a1')).toBeHidden();
  });

  test('should keep the classes set by the user', async ({ page }) => {
    await page.evaluate(() => {
      document.body.innerHTML = `<jp-tree-view>
        <jp-tree-item id="a" class="mine nested">A</jp-tree-item>
        <jp-tree-item id="b">B</jp-tree-item>
      </jp-tree-view>`;
    });
    await page.locator('#a').click();
    await expect(page.locator('#a')).toHaveClass('mine nested selected');
    await page.locator('#b').click();
    await expect(page.locator('#a')).toHaveClass('mine nested');
    await expect(page.locator('#b')).toHaveClass('selected');
  });

  test('should follow the selection changed when detached', async ({
    page
  }) => {
    await page.locator('#a').click();
    await expectSelected(page, 'a');
    await page.locator('jp-tree-view').evaluate(node => {
      const parent = node.parentElement as HTMLElement;
      node.remove();
      (node.querySelector('#a') as any).selected = false;
      (node.querySelector('#a2') as any).selected = true;
      parent.appendChild(node);
    });
    await expectSelected(page, 'a2');
    await page.locator('#c').click();
    await expectSelected(page, 'c');
  });

  test('should display the focus on an empty tree', async ({ page }) => {
    await page.evaluate(() => {
      document.body.innerHTML = `<button id="before">Before</button>
      <jp-tree-view></jp-tree-view>`;
    });
    await page.locator('#before').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('jp-tree-view')).toBeFocused();
    await expect(page.locator('jp-tree-view')).not.toHaveCSS(
      'outline-style',
      'none'
    );
  });

  test('should follow the dir attribute', async ({ page }) => {
    await page.evaluate(() => {
      document.body.innerHTML = `<div dir="rtl">
        <jp-tree-view>
          <jp-tree-item id="a">A
            <jp-tree-item id="a1">A1
              <jp-tree-item>A1x</jp-tree-item>
            </jp-tree-item>
          </jp-tree-item>
        </jp-tree-view>
      </div>`;
      // Display the child items, without rotating the glyph.
      (document.querySelector('#a') as any).renderCollapsedChildren = true;
    });
    await expect(page.locator('#a1')).toBeVisible();

    for (const id of ['a', 'a1']) {
      await expect(
        page.locator(`#${id} > .positioning-region .expand-collapse-glyph`)
      ).toHaveCSS('transform', 'matrix(-1, 0, 0, -1, 0, 0)');
      // The button is on the right of the label.
      const isButtonAfter = await page.locator(`#${id}`).evaluate(node => {
        const range = document.createRange();
        range.selectNode(node.firstChild as Node);
        const button = node.shadowRoot?.querySelector(
          '.expand-collapse-button'
        ) as Element;
        return (
          button.getBoundingClientRect().left >
          range.getBoundingClientRect().left
        );
      });
      expect(isButtonAfter).toBe(true);
    }
  });
});
