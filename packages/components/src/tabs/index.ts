// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, nothing, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { styleMap } from 'lit/directives/style-map.js';
import { tabsStyles as styles } from './tabs.styles.js';
import { booleanConverter, litRegistry } from '../utilities/lit/index.js';

export * from '../tab/index.js';
export * from '../tab-panel/index.js';

/**
 * The orientation of the {@link Tabs} component
 * @public
 */
export const TabsOrientation = {
  vertical: 'vertical',
  horizontal: 'horizontal'
} as const;

/**
 * The types for the {@link Tabs} orientation
 * @public
 */
export type TabsOrientation =
  (typeof TabsOrientation)[keyof typeof TabsOrientation];

/**
 * Counter used to generate the ids of the tabs and panels without id.
 */
let idCounter = 0;

/**
 * Tabs class
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#tablist | ARIA tablist }.
 *
 * @slot start - Content which can be provided before the tablist element
 * @slot end - Content which can be provided after the tablist element
 * @slot tab - The slot for tabs
 * @slot tabpanel - The slot for tabpanels
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 * @csspart tablist - The element wrapping for the tabs
 * @csspart tab - The tab slot
 * @csspart activeIndicator - The visual indicator
 * @csspart tabpanel - The tabpanel slot
 * @fires change - Fires a custom 'change' event when a tab is clicked or during keyboard navigation
 *
 * @public
 * @tagname jp-tabs
 */
class JupyterTabs extends LitElement {
  static styles = styles;

  /**
   * The orientation
   *
   * @public
   * @remarks
   * HTML Attribute: orientation
   */
  @property({ reflect: true })
  orientation: TabsOrientation = TabsOrientation.horizontal;

  /**
   * The id of the active tab
   *
   * @public
   * @remarks
   * HTML Attribute: activeid
   */
  @property({ reflect: true })
  activeid: string;

  /**
   * Whether or not to show the active indicator
   *
   * @public
   * @remarks
   * HTML Attribute: activeindicator
   */
  @property({ converter: booleanConverter, reflect: true })
  activeindicator = true;

  /**
   * A reference to the active tab
   *
   * @public
   */
  activetab: HTMLElement;

  /**
   * The elements assigned to the tab slot.
   *
   * @internal
   */
  @state()
  tabs: HTMLElement[] = [];

  /**
   * The elements assigned to the tabpanel slot.
   *
   * @internal
   */
  tabpanels: HTMLElement[] = [];

  @state()
  private _activeTabIndex = 0;

  @state()
  private _hasStart = false;

  @state()
  private _hasEnd = false;

  /**
   * Move the active tab by the given number of tabs, ignoring the disabled and
   * hidden ones.
   *
   * @public
   * @param adjustment - The number of tabs to move by; negative to move backward
   */
  adjust(adjustment: number): void {
    const focusableTabs = this.tabs.filter(isFocusable);
    if (focusableTabs.length === 0) {
      return;
    }
    const index = focusableTabs.indexOf(this.activetab) + adjustment;
    const nextTab =
      focusableTabs[Math.min(Math.max(index, 0), focusableTabs.length - 1)];
    this._activateTab(this.tabs.indexOf(nextTab));
  }

  protected render(): unknown {
    const showActiveIndicator =
      this.activeindicator && this.tabs.some(isFocusable);
    const position = `${this._activeTabIndex + 1}`;
    return html`<span
        part="start"
        class=${ifDefined(this._hasStart ? 'start' : undefined)}
        ><slot name="start" @slotchange=${this._handleStartChange}></slot
      ></span>
      <div
        class="tablist"
        part="tablist"
        role="tablist"
        aria-orientation=${this._isHorizontal() ? 'horizontal' : 'vertical'}
      >
        <slot
          class="tab"
          name="tab"
          part="tab"
          @slotchange=${this._handleTabsChange}
          @click=${this._handleTabClick}
          @keydown=${this._handleTabKeyDown}
        ></slot>
        ${showActiveIndicator
          ? html`<div
              class="activeIndicator"
              part="activeIndicator"
              style=${styleMap(
                this._isHorizontal()
                  ? { gridColumn: position }
                  : { gridRow: position }
              )}
            ></div>`
          : nothing}
      </div>
      <span part="end" class=${ifDefined(this._hasEnd ? 'end' : undefined)}
        ><slot name="end" @slotchange=${this._handleEndChange}></slot
      ></span>
      <div class="tabpanel" part="tabpanel">
        <slot name="tabpanel" @slotchange=${this._handleTabPanelsChange}></slot>
      </div>`;
  }

  protected willUpdate(changedProperties: PropertyValues<this>): void {
    super.willUpdate(changedProperties);
    if (
      changedProperties.has('orientation') ||
      changedProperties.has('activeid')
    ) {
      this._updateTabs();
    }
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('orientation')) {
      // Keep the class on the host, as the FAST component did.
      const previous = changedProperties.get('orientation');
      if (previous) {
        this.classList.remove(previous);
      }
      if (this.orientation) {
        this.classList.add(this.orientation);
      }
    }
  }

  private _isHorizontal(): boolean {
    return this.orientation === TabsOrientation.horizontal;
  }

  /**
   * Update the tabs and the panels from the active id.
   */
  private _updateTabs(): void {
    if (this.tabs.length === 0) {
      return;
    }
    setMissingIds(this.tabs, 'jp-tab');
    setMissingIds(this.tabpanels, 'jp-tab-panel');
    this._activeTabIndex = this._findActiveTabIndex();

    const isHorizontal = this._isHorizontal();
    this.tabs.forEach((tab, index) => {
      const isActive = index === this._activeTabIndex && isFocusable(tab);
      tab.setAttribute('aria-selected', `${isActive}`);
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
      setOptionalAttribute(tab, 'aria-controls', this.tabpanels[index]?.id);
      tab.style.gridColumn = isHorizontal ? `${index + 1}` : '';
      tab.style.gridRow = isHorizontal ? '' : `${index + 1}`;
      tab.classList.toggle('vertical', !isHorizontal);
      if (isActive) {
        this.activetab = tab;
        this.activeid = tab.id;
      }
    });
    this.tabpanels.forEach((panel, index) => {
      setOptionalAttribute(panel, 'aria-labelledby', this.tabs[index]?.id);
      panel.toggleAttribute('hidden', index !== this._activeTabIndex);
    });
  }

  /**
   * Get the index of the tab matching the active id. If it is missing, disabled
   * or hidden, fall back to the first focusable tab, for the tabs to be
   * reachable with the keyboard; or to the first tab if none is focusable.
   */
  private _findActiveTabIndex(): number {
    const index = this.tabs.findIndex(
      tab => tab.id === this.activeid && isFocusable(tab)
    );
    return index !== -1 ? index : Math.max(this.tabs.findIndex(isFocusable), 0);
  }

  /**
   * Activate a tab following a user interaction.
   */
  private _activateTab(index: number): void {
    const tab = this.tabs[index];
    const hasChanged = index !== this._activeTabIndex;
    if (hasChanged) {
      this.activeid = tab.id;
      // Do not wait for the update, for the tabs and the panels to be up to
      // date when the event is emitted.
      this._updateTabs();
    }
    tab.focus();
    if (hasChanged) {
      this.dispatchEvent(
        new CustomEvent('change', {
          detail: this.activetab,
          bubbles: true,
          composed: true,
          cancelable: true
        })
      );
    }
  }

  /**
   * Activate the next focusable tab in the given direction, looping at the
   * ends.
   */
  private _moveActiveTab(direction: 1 | -1): void {
    const count = this.tabs.length;
    const start = Math.max(this.tabs.indexOf(this.activetab), 0);
    for (let step = 1; step < count; step++) {
      const index = (start + direction * step + count) % count;
      if (isFocusable(this.tabs[index])) {
        this._activateTab(index);
        return;
      }
    }
  }

  private _handleTabClick(event: Event): void {
    const path = event.composedPath();
    const index = this.tabs.findIndex(tab => path.includes(tab));
    if (index !== -1 && isFocusable(this.tabs[index])) {
      this._activateTab(index);
    }
  }

  private _handleTabKeyDown(event: KeyboardEvent): void {
    const isHorizontal = this._isHorizontal();
    switch (event.key) {
      case isHorizontal ? 'ArrowLeft' : 'ArrowUp':
        event.preventDefault();
        this._moveActiveTab(-1);
        break;
      case isHorizontal ? 'ArrowRight' : 'ArrowDown':
        event.preventDefault();
        this._moveActiveTab(1);
        break;
      case 'Home':
        event.preventDefault();
        this.adjust(-this.tabs.length);
        break;
      case 'End':
        event.preventDefault();
        this.adjust(this.tabs.length);
        break;
    }
  }

  // When adding or removing both a tab and its panel, the tabs are updated once
  // the last one is slotted, as the FAST component did.

  private _handleTabsChange(event: Event): void {
    this.tabs = getAssignedElements(event);
    if (this.tabs.length <= this.tabpanels.length) {
      this._updateTabs();
    }
  }

  private _handleTabPanelsChange(event: Event): void {
    this.tabpanels = getAssignedElements(event);
    if (this.tabpanels.length <= this.tabs.length) {
      this._updateTabs();
    }
  }

  private _handleStartChange(event: Event): void {
    this._hasStart =
      (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleEndChange(event: Event): void {
    this._hasEnd = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }
}

function getAssignedElements(event: Event): HTMLElement[] {
  return (
    event.currentTarget as HTMLSlotElement
  ).assignedElements() as HTMLElement[];
}

function isFocusable(tab: HTMLElement): boolean {
  return (
    tab.getAttribute('aria-disabled') !== 'true' && !tab.hasAttribute('hidden')
  );
}

function setMissingIds(elements: HTMLElement[], prefix: string): void {
  elements.forEach(element => {
    if (!element.id) {
      element.id = `${prefix}-${++idCounter}`;
    }
  });
}

function setOptionalAttribute(
  element: HTMLElement,
  name: string,
  value: string | undefined
): void {
  if (value === undefined) {
    element.removeAttribute(name);
  } else {
    element.setAttribute(name, value);
  }
}

/**
 * A function that returns a {@link Tabs} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-tabs>`
 */
export const jpTabs = litRegistry('tabs', JupyterTabs);

export { JupyterTabs as Tabs, styles as tabsStyles };
