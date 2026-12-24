// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, nothing, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { isTreeItemElement } from './is-tree-item-element.js';
import { treeItemStyles as styles } from './tree-item.styles.js';
import {
  booleanConverter,
  DefinitionContent,
  getDefinitionOptions,
  litRegistry
} from '../utilities/lit/index.js';

/**
 * Tree item definition options
 *
 * @public
 */
export interface TreeItemOptions {
  /**
   * The glyph of the expand/collapse button
   */
  expandCollapseGlyph: DefinitionContent;
}

/**
 * Tree item class
 *
 * @slot start - Content which can be provided before the tree item content
 * @slot end - Content which can be provided after the tree item content
 * @slot - The default slot for tree item text content
 * @slot item - The slot for tree items (tree items manage this assignment themselves)
 * @slot expand-collapse-glyph - The glyph of the expand/collapse button
 * @csspart positioning-region - The element used to position the tree item content with exception of any child nodes
 * @csspart content-region - The element containing the expand/collapse, start, and end slots
 * @csspart items - The element wrapping any child items
 * @csspart expand-collapse-button - The expand/collapse button
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 * @fires expanded-change - Fires a custom 'expanded-change' event when the expanded state changes
 * @fires selected-change - Fires a custom 'selected-change' event when the selected state changes
 *
 * @public
 * @tagname jp-tree-item
 */
class JupyterTreeItem extends LitElement {
  static styles = styles;

  /**
   * The default definition options.
   *
   * @internal
   */
  static definitionOptions: TreeItemOptions = {
    expandCollapseGlyph: html`<svg
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      class="expand-collapse-glyph"
    >
      <path
        d="M5.00001 12.3263C5.00124 12.5147 5.05566 12.699 5.15699 12.8578C5.25831 13.0167 5.40243 13.1437 5.57273 13.2242C5.74304 13.3047 5.9326 13.3354 6.11959 13.3128C6.30659 13.2902 6.4834 13.2152 6.62967 13.0965L10.8988 8.83532C11.0739 8.69473 11.2153 8.51658 11.3124 8.31402C11.4096 8.11146 11.46 7.88966 11.46 7.66499C11.46 7.44033 11.4096 7.21853 11.3124 7.01597C11.2153 6.81341 11.0739 6.63526 10.8988 6.49467L6.62967 2.22347C6.48274 2.10422 6.30501 2.02912 6.11712 2.00691C5.92923 1.9847 5.73889 2.01628 5.56823 2.09799C5.39757 2.17969 5.25358 2.30817 5.153 2.46849C5.05241 2.62882 4.99936 2.8144 5.00001 3.00369V12.3263Z"
      />
    </svg>`
  };

  /**
   * Places document focus on a tree item
   *
   * @public
   * @param el - the element to focus
   */
  static focusItem(el: HTMLElement): void {
    el.focus();
  }

  /**
   * When true, the control will be appear expanded by user interaction.
   *
   * @public
   * @remarks
   * HTML Attribute: expanded
   */
  @property({ converter: booleanConverter, reflect: true })
  get expanded(): boolean {
    return this._expanded;
  }
  set expanded(value: boolean) {
    const hasChanged = this._expanded !== !!value;
    this._expanded = !!value;
    if (hasChanged) {
      this._emit('expanded-change');
    }
  }

  /**
   * When true, the control will appear selected by user interaction.
   *
   * @public
   * @remarks
   * HTML Attribute: selected
   */
  @property({ converter: booleanConverter, reflect: true })
  get selected(): boolean {
    return this._selected;
  }
  set selected(value: boolean) {
    const hasChanged = this._selected !== !!value;
    this._selected = !!value;
    if (hasChanged) {
      this._emit('selected-change');
    }
  }

  /**
   * When true, the control will be immutable by user interaction. See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled | disabled HTML attribute} for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: disabled
   */
  @property({ converter: booleanConverter, reflect: true })
  disabled = false;

  /**
   * Whether the item is displayed in a tree with nested items.
   *
   * It is set by the parent tree item or tree view.
   *
   * @internal
   */
  @property({ attribute: false })
  nested = false;

  /**
   * Whether the child items are displayed when the item is collapsed.
   *
   * @internal
   */
  @property({ attribute: false })
  renderCollapsedChildren = false;

  @state()
  private _hasStart = false;

  @state()
  private _hasEnd = false;

  private _expanded = false;
  private _selected = false;
  /**
   * Whether the element is connected. Contrary to `isConnected`, it is still
   * `false` when the initial attributes are read, for them not to emit events.
   */
  private _isReady = false;

  /**
   * The state classes added by the component, to not remove the ones set by the
   * user (e.g. JupyterLab sets `nested` on the items of flat trees).
   */
  private _ownClasses = new Set<string>();

  constructor() {
    super();
    this.addEventListener('focusin', event => {
      if (this._isOwnEvent(event)) {
        this.setAttribute('tabindex', '0');
      }
    });
    this.addEventListener('focusout', event => {
      if (this._isOwnEvent(event)) {
        this.setAttribute('tabindex', '-1');
      }
    });
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'treeitem');
    this.setAttribute('tabindex', '-1');
    if (this.isNestedItem()) {
      this.setAttribute('slot', 'item');
    } else if (this.getAttribute('slot') === 'item') {
      // The item has been moved out of its parent item.
      this.removeAttribute('slot');
    }
    this._isReady = true;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._isReady = false;
  }

  /**
   * Whether the item is a child of another tree item
   *
   * @public
   */
  isNestedItem(): boolean {
    return isTreeItemElement(this.parentElement);
  }

  /**
   * Gets number of children
   *
   * @internal
   */
  childItemLength(): number {
    return Array.from(this.children).filter(isTreeItemElement).length;
  }

  protected render(): unknown {
    const { expandCollapseGlyph } = getDefinitionOptions<TreeItemOptions>(this);
    const hasChildItems = this.childItemLength() > 0;
    const showItems =
      hasChildItems && (this.expanded || this.renderCollapsedChildren);
    // The item slot is always rendered, to be notified of the child items
    // changes even if the item is collapsed.
    return html`<div class="positioning-region" part="positioning-region">
        <div class="content-region" part="content-region">
          ${hasChildItems
            ? html`<div
                aria-hidden="true"
                class="expand-collapse-button"
                part="expand-collapse-button"
                @click=${this._handleExpandCollapseButtonClick}
              >
                <slot name="expand-collapse-glyph">${expandCollapseGlyph}</slot>
              </div>`
            : nothing}
          <span
            part="start"
            class=${ifDefined(this._hasStart ? 'start' : undefined)}
            ><slot name="start" @slotchange=${this._handleStartChange}></slot
          ></span>
          <slot @slotchange=${this._handleContentChange}></slot>
          <span part="end" class=${ifDefined(this._hasEnd ? 'end' : undefined)}
            ><slot name="end" @slotchange=${this._handleEndChange}></slot
          ></span>
        </div>
      </div>
      <div role="group" class="items" part="items" ?hidden=${!showItems}>
        <slot name="item" @slotchange=${this._handleItemsChange}></slot>
      </div>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    // Keep the classes on the host, as the FAST component did.
    this._toggleClass('expanded', this.expanded);
    this._toggleClass('selected', this.selected);
    this._toggleClass('nested', this.nested);
    this._toggleClass('disabled', this.disabled);

    if (this.childItemLength() > 0) {
      this.setAttribute('aria-expanded', `${this.expanded}`);
    } else {
      this.removeAttribute('aria-expanded');
    }
    this.setAttribute('aria-selected', `${this.selected}`);
    this.setAttribute('aria-disabled', `${this.disabled}`);
  }

  /**
   * Whether an event comes from the item or its content, and not from a nested
   * item.
   */
  private _isOwnEvent(event: Event): boolean {
    return (event.target as Element).closest("[role='treeitem']") === this;
  }

  private _toggleClass(name: string, isActive: boolean): void {
    if (isActive && !this.classList.contains(name)) {
      this.classList.add(name);
      this._ownClasses.add(name);
    } else if (!isActive && this._ownClasses.delete(name)) {
      this.classList.remove(name);
    }
  }

  /**
   * Emit an event synchronously when a state changes: the tree view relies on
   * it to keep a single selected item.
   */
  private _emit(type: string): void {
    if (this._isReady) {
      this.dispatchEvent(
        new CustomEvent(type, {
          detail: this,
          bubbles: true,
          composed: true,
          cancelable: true
        })
      );
    }
  }

  private _handleExpandCollapseButtonClick(event: Event): void {
    if (!this.disabled && !event.defaultPrevented) {
      this.expanded = !this.expanded;
    }
    // Let the tree view know that the click is handled, for the item not to be
    // selected.
    event.preventDefault();
  }

  private _handleItemsChange(event: Event): void {
    (event.target as HTMLSlotElement).assignedElements().forEach(element => {
      if (isTreeItemElement(element)) {
        (element as JupyterTreeItem).nested = true;
      }
    });
    this.requestUpdate();
  }

  private _handleContentChange(): void {
    // A child with the tree item role may not be assigned to the item slot.
    this.requestUpdate();
  }

  private _handleStartChange(event: Event): void {
    this._hasStart =
      (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleEndChange(event: Event): void {
    this._hasEnd = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }
}

/**
 * A function that returns a {@link TreeItem} registration for configuring the component with a DesignSystem.
 *
 * The glyph of the expand/collapse button can be customized with the
 * {@link TreeItemOptions}, e.g. `jpTreeItem({ expandCollapseGlyph: '>' })`.
 * Set the class `expand-collapse-glyph` on an element of a Lit template for it
 * to be sized and rotated as the default glyph.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-tree-item>`
 */
export const jpTreeItem = litRegistry<TreeItemOptions>(
  'tree-item',
  JupyterTreeItem
);

export { JupyterTreeItem as TreeItem, styles as treeItemStyles };
