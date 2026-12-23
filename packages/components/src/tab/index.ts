// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { tabStyles as styles } from './tab.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Tab class
 *
 * The tab is assigned to the `tab` slot of its parent tabs element, which
 * manages its selected state.
 *
 * @slot - The default slot for the tab content
 *
 * @public
 * @tagname jp-tab
 */
class JupyterTab extends LitElement {
  static styles = styles;

  /**
   * When true, the tab cannot be activated by user interaction.
   *
   * @public
   * @remarks
   * HTML Attribute: disabled
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('slot', 'tab');
    this.setAttribute('role', 'tab');
    // Set before the first update, as it is read by the parent tabs when the
    // tab is slotted.
    this._updateAriaDisabled();
  }

  protected render(): unknown {
    return html`<slot></slot>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('disabled')) {
      this._updateAriaDisabled();
    }
  }

  private _updateAriaDisabled(): void {
    this.setAttribute('aria-disabled', `${this.disabled}`);
  }
}

/**
 * A function that returns a {@link Tab} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-tab>`
 */
export const jpTab = litRegistry('tab', JupyterTab);

export { JupyterTab as Tab, styles as tabStyles };
