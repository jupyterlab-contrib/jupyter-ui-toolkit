// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { AccordionItem } from '../accordion-item/index.js';
import { accordionStyles as styles } from './accordion.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

export * from '../accordion-item/index.js';

/**
 * Expand mode for {@link Accordion}
 * @public
 */
export const AccordionExpandMode = {
  /**
   * Designates only a single {@link AccordionItem} can be open a time.
   */
  single: 'single',
  /**
   * Designates multiple {@link AccordionItem | AccordionItems} can be open simultaneously.
   */
  multi: 'multi'
} as const;

/**
 * Type for the {@link Accordion} Expand Mode
 * @public
 */
export type AccordionExpandMode =
  (typeof AccordionExpandMode)[keyof typeof AccordionExpandMode];

/**
 * Accordion class
 *
 * Implements {@link https://www.w3.org/TR/wai-aria-practices-1.1/#accordion | ARIA Accordion}.
 *
 * @slot - The default slot for the accordion items
 * @slot item - The slot for the accordion items (deprecated, use the default slot)
 * @csspart item - The slot for the accordion items
 * @fires change - Fires a custom 'change' event when the active item changes
 *
 * @public
 * @tagname jp-accordion
 */
class JupyterAccordion extends LitElement {
  static styles = styles;

  /**
   * Controls the expand mode of the Accordion, either allowing
   * single or multiple item expansion.
   *
   * @public
   * @remarks
   * HTML attribute: expand-mode
   */
  @property({ attribute: 'expand-mode', reflect: true })
  expandmode: AccordionExpandMode = AccordionExpandMode.multi;

  /**
   * The id of the active item.
   *
   * @public
   */
  activeid: string | null = null;

  /**
   * The items assigned to the slots.
   *
   * @internal
   */
  accordionItems: HTMLElement[] = [];

  private _activeItemIndex = 0;
  private _accordionIds: (string | null)[] = [];
  // The items opened by the user, the last opened one at the end.
  private _openedItems: AccordionItem[] = [];

  connectedCallback(): void {
    super.connectedCallback();
    // On reconnection, the slot assignment does not change, so `slotchange`
    // is not fired: restore the listeners removed in `disconnectedCallback`,
    // without changing the state of the items.
    this._addItemListeners(this.accordionItems);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._removeItemListeners(this.accordionItems);
  }

  protected render(): unknown {
    // TODO: deprecate slot name `item` to only support default slot https://github.com/microsoft/fast/issues/5515
    return html`<slot @slotchange=${this._handleSlotChange}></slot>
      <slot
        name="item"
        part="item"
        @slotchange=${this._handleSlotChange}
      ></slot>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    // The initial mode is handled when the items are slotted.
    if (changedProperties.get('expandmode') !== undefined) {
      this._handleExpandModeChange();
    }
  }

  /**
   * Update the items when the mode changes: switching to the single mode only
   * keeps the last opened item expanded.
   */
  private _handleExpandModeChange(): void {
    this.accordionItems.forEach(item => {
      if (!item.hasAttribute('disabled')) {
        item.removeAttribute('aria-disabled');
      }
    });
    if (!this._isSingleExpandMode()) {
      return;
    }
    const lastOpened = this._openedItems
      .filter(item => item.expanded && this.accordionItems.includes(item))
      .pop();
    const expandedItem = lastOpened ?? this._findExpandedItem();
    if (!expandedItem) {
      return;
    }
    this.accordionItems.forEach(item => {
      if (item instanceof AccordionItem) {
        item.expanded = item === expandedItem;
      }
    });
    expandedItem.setAttribute('aria-disabled', 'true');
    this._activeItemIndex = this.accordionItems.indexOf(expandedItem);
    this.activeid = expandedItem.getAttribute('id');
  }

  private _handleSlotChange(): void {
    const slots = this.renderRoot.querySelectorAll('slot');
    const items = Array.from(slots).flatMap(
      slot => slot.assignedElements() as HTMLElement[]
    );
    this._removeItemListeners(this.accordionItems);
    this.accordionItems = items;
    this._setItems();
  }

  private _setItems(): void {
    if (this.accordionItems.length === 0) {
      return;
    }
    this._accordionIds = this._getItemIds();
    this.accordionItems.forEach((item, index) => {
      if (item instanceof AccordionItem) {
        if (this._isSingleExpandMode()) {
          item.expanded = this._activeItemIndex === index;
        }
      }
      const itemId = this._accordionIds[index];
      item.setAttribute(
        'id',
        typeof itemId !== 'string' ? `accordion-${index + 1}` : itemId
      );
      this.activeid = this._accordionIds[this._activeItemIndex];
    });
    this._addItemListeners(this.accordionItems);
    if (this._isSingleExpandMode()) {
      const expandedItem = this._findExpandedItem() ?? this.accordionItems[0];
      expandedItem.setAttribute('aria-disabled', 'true');
    }
  }

  private _addItemListeners(items: HTMLElement[]): void {
    items.forEach(item => {
      if (item instanceof AccordionItem) {
        item.addEventListener('change', this._activeItemChange);
      }
      item.addEventListener('keydown', this._handleItemKeyDown);
      item.addEventListener('focus', this._handleItemFocus);
    });
  }

  private _removeItemListeners(items: HTMLElement[]): void {
    items.forEach(item => {
      item.removeEventListener('change', this._activeItemChange);
      item.removeEventListener('keydown', this._handleItemKeyDown);
      item.removeEventListener('focus', this._handleItemFocus);
    });
  }

  private _activeItemChange = (event: Event): void => {
    // Ignore the events of nested accordions.
    if (event.defaultPrevented || event.target !== event.currentTarget) {
      return;
    }
    event.preventDefault();
    const selectedItem = event.target as AccordionItem;
    this.activeid = selectedItem.getAttribute('id');
    if (this._isSingleExpandMode()) {
      this._resetItems();
      selectedItem.expanded = true;
      selectedItem.setAttribute('aria-disabled', 'true');
      this.accordionItems.forEach(item => {
        if (!item.hasAttribute('disabled') && item.id !== this.activeid) {
          item.removeAttribute('aria-disabled');
        }
      });
    }
    this._openedItems = this._openedItems.filter(
      item => item !== selectedItem && item.expanded
    );
    if (selectedItem.expanded) {
      this._openedItems.push(selectedItem);
    }
    this._activeItemIndex = this.accordionItems.indexOf(selectedItem);
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: this.activeid,
        bubbles: true,
        composed: true,
        cancelable: true
      })
    );
  };

  private _handleItemKeyDown = (event: KeyboardEvent): void => {
    // Only handle the keydown if the event target is the accordion item, to
    // keep the arrow keys in the panel content.
    if (event.target !== event.currentTarget) {
      return;
    }
    this._accordionIds = this._getItemIds();
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        this._adjust(-1);
        break;
      case 'ArrowDown':
        event.preventDefault();
        this._adjust(1);
        break;
      case 'Home':
        this._activeItemIndex = 0;
        this._focusItem();
        break;
      case 'End':
        this._activeItemIndex = this.accordionItems.length - 1;
        this._focusItem();
        break;
    }
  };

  private _handleItemFocus = (event: FocusEvent): void => {
    // Update the active item when the focus moves to an item by other means
    // than the arrow keys; only if the focus is on the item itself, and not
    // on its content.
    if (event.target === event.currentTarget) {
      const focusedIndex = this.accordionItems.indexOf(
        event.target as HTMLElement
      );
      if (focusedIndex !== -1) {
        this._activeItemIndex = focusedIndex;
        this.activeid = this._accordionIds[focusedIndex];
      }
    }
  };

  private _findExpandedItem(): HTMLElement | null {
    return (
      this.accordionItems.find(
        item => item instanceof AccordionItem && item.expanded
      ) ?? null
    );
  }

  private _resetItems(): void {
    this.accordionItems.forEach(item => {
      if (item instanceof AccordionItem) {
        item.expanded = false;
      }
    });
  }

  private _getItemIds(): (string | null)[] {
    return this.accordionItems.map(item => item.getAttribute('id'));
  }

  private _isSingleExpandMode(): boolean {
    return this.expandmode === AccordionExpandMode.single;
  }

  private _adjust(adjustment: number): void {
    const length = this.accordionItems.length;
    // Wrap in bounds: past the last item goes to the first one, and conversely.
    const index = this._activeItemIndex + adjustment;
    this._activeItemIndex =
      index < 0 ? length - 1 : index > length - 1 ? 0 : index;
    this._focusItem();
  }

  private _focusItem(): void {
    const element = this.accordionItems[this._activeItemIndex];
    if (element instanceof AccordionItem) {
      element.expandbutton.focus();
    }
  }
}

/**
 * A function that returns a {@link Accordion} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-accordion>`
 */
export const jpAccordion = litRegistry('accordion', JupyterAccordion);

export { JupyterAccordion as Accordion, styles as accordionStyles };
