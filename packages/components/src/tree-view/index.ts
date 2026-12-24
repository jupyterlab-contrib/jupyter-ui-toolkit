// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { TreeItem } from '../tree-item/index.js';
import { isTreeItemElement } from '../tree-item/is-tree-item-element.js';
import { treeViewStyles as styles } from './tree-view.styles.js';
import { booleanConverter, litRegistry } from '../utilities/lit/index.js';

/**
 * Tree view class
 *
 * Implements the {@link https://w3c.github.io/aria-practices/#TreeView | ARIA TreeView }.
 *
 * @slot - The default slot for tree items
 *
 * @public
 * @tagname jp-tree-view
 */
class JupyterTreeView extends LitElement {
  static styles = styles;

  /**
   * This attribute has no effect, as in the FAST component.
   *
   * @public
   * @remarks
   * HTML Attribute: render-collapsed-nodes
   */
  @property({
    attribute: 'render-collapsed-nodes',
    converter: booleanConverter,
    reflect: true
  })
  renderCollapsedNodes: boolean;

  /**
   * The currently selected tree item
   *
   * @public
   */
  currentSelected: HTMLElement | TreeItem | null = null;

  /**
   * The elements assigned to the default slot.
   *
   * @internal
   */
  slottedTreeItems: Element[] = [];

  /**
   * The last focused element, focused again when the tree gets the focus.
   */
  private _currentFocused: HTMLElement | null = null;

  constructor() {
    super();
    this.addEventListener('keydown', this._handleKeyDown);
    this.addEventListener('focusin', this._handleFocusIn);
    this.addEventListener('focusout', this._handleFocusOut);
    this.addEventListener('click', this._handleClick);
    this.addEventListener('selected-change', this._handleSelectedChange);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'tree');
    this.setAttribute('tabindex', '0');
    if (this.hasUpdated) {
      // On reconnection, `slotchange` is not fired if the slotted items did not
      // change, but the selection may have changed without emitting events. Wait
      // for the items to be connected.
      queueMicrotask(() => this.setItems());
    }
  }

  /**
   * Update the selected item and the nested state of the items.
   *
   * It is called by the React wrapper, do not rename it.
   *
   * @internal
   */
  setItems(): void {
    const items = this._getItems();
    this.currentSelected = items.find(isSelected) ?? null;

    const nested = this.slottedTreeItems.some(
      element =>
        isTreeItemElement(element) && element.querySelector("[role='treeitem']")
    );
    items.forEach(item => {
      (item as TreeItem).nested =
        nested || isTreeItemElement(item.parentElement);
    });
  }

  protected render(): unknown {
    return html`<slot @slotchange=${this._handleSlotChange}></slot>`;
  }

  private _getItems(): HTMLElement[] {
    return Array.from(this.querySelectorAll<HTMLElement>("[role='treeitem']"));
  }

  /**
   * Get the items which are not in a collapsed item.
   */
  private _getVisibleItems(): HTMLElement[] {
    return this._getItems().filter(isDisplayed);
  }

  private _focusNextItem(delta: 1 | -1, item: HTMLElement): void {
    const items = this._getVisibleItems();
    const nextItem = items[items.indexOf(item) + delta];
    if (nextItem) {
      TreeItem.focusItem(nextItem);
    }
  }

  private _handleSlotChange(event: Event): void {
    this.slottedTreeItems = (
      event.target as HTMLSlotElement
    ).assignedElements();
    this.setItems();
  }

  private _handleFocusIn = (event: FocusEvent): void => {
    if (this.slottedTreeItems.length < 1) {
      return;
    }
    if (event.target !== this) {
      this.setAttribute('tabindex', '-1');
      this._currentFocused = event.target as HTMLElement;
      return;
    }

    let item = this._currentFocused;
    if (!item || !this.contains(item) || !isDisplayed(item)) {
      // Default to the selected item, or to the first one.
      const items = this._getVisibleItems();
      item = items.find(isSelected) ?? items[0];
    }
    if (item) {
      TreeItem.focusItem(item);
    }
  };

  private _handleFocusOut = (event: FocusEvent): void => {
    if (!this.contains(event.relatedTarget as Node | null)) {
      this.setAttribute('tabindex', '0');
    }
  };

  private _handleKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || this.slottedTreeItems.length < 1) {
      return;
    }

    const item = isTreeItemElement(event.target) ? event.target : null;
    if (!item && event.target !== this) {
      // Let the controls in the items (e.g. a button) handle their keys.
      return;
    }
    switch (event.key) {
      case 'Home':
      case 'End': {
        const items = this._getVisibleItems();
        const target = items[event.key === 'Home' ? 0 : items.length - 1];
        if (target) {
          TreeItem.focusItem(target);
        }
        break;
      }
      case 'ArrowLeft':
        if (item instanceof TreeItem) {
          if (item.childItemLength() > 0 && item.expanded && !item.disabled) {
            item.expanded = false;
          } else if (item.parentElement instanceof TreeItem) {
            TreeItem.focusItem(item.parentElement);
          }
        }
        break;
      case 'ArrowRight':
        if (item instanceof TreeItem && item.childItemLength() > 0) {
          if (item.expanded) {
            this._focusNextItem(1, item);
          } else if (!item.disabled) {
            item.expanded = true;
          }
        }
        break;
      case 'ArrowDown':
        if (item) {
          this._focusNextItem(1, item);
        }
        break;
      case 'ArrowUp':
        if (item) {
          this._focusNextItem(-1, item);
        }
        break;
      case 'Enter':
        this._handleClick(event);
        break;
      default:
        return;
    }
    // The FAST template prevented the default action of the handled keys.
    event.preventDefault();
  };

  /**
   * Select the item containing the target of the event.
   */
  private _handleClick = (event: Event): void => {
    if (event.defaultPrevented || !(event.target instanceof Element)) {
      return;
    }

    let element: Element | null = event.target;
    while (element && element !== this && !isTreeItemElement(element)) {
      element = element.parentElement;
    }
    if (isTreeItemElement(element) && !(element as TreeItem).disabled) {
      (element as TreeItem).selected = true;
    }
    // The FAST template prevented the default action.
    event.preventDefault();
  };

  /**
   * Keep a single selected item.
   */
  private _handleSelectedChange = (event: Event): void => {
    if (event.defaultPrevented || !isTreeItemElement(event.target)) {
      return;
    }

    const item = event.target as TreeItem;
    if (item.selected) {
      if (this.currentSelected && this.currentSelected !== item) {
        (this.currentSelected as TreeItem).selected = false;
      }
      this.currentSelected = item;
    } else if (this.currentSelected === item) {
      this.currentSelected = null;
    }
    // The FAST template prevented the default action.
    event.preventDefault();
  };
}

function isSelected(item: HTMLElement): boolean {
  return (item as TreeItem).selected;
}

/**
 * Whether an element is displayed, i.e. not in a collapsed item.
 */
function isDisplayed(element: HTMLElement): boolean {
  return element.offsetParent !== null;
}

/**
 * A function that returns a {@link TreeView} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-tree-view>`
 */
export const jpTreeView = litRegistry('tree-view', JupyterTreeView);

export { JupyterTreeView as TreeView, styles as treeViewStyles };
