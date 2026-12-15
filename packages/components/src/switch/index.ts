// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { state } from 'lit/decorators.js';
import { switchStyles as styles } from './switch.styles.js';
import {
  CheckableFormAssociated,
  litRegistry
} from '../utilities/lit/index.js';

/**
 * Switch class
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#switch | ARIA switch }.
 *
 * @slot - The default slot for the label
 * @slot switch - The content of the switch, replacing the default checked indicator
 * @slot checked-message - The message when in a checked state
 * @slot unchecked-message - The message when in an unchecked state
 * @csspart label - The label
 * @csspart switch - The element representing the switch, which wraps the indicator
 * @csspart checked-indicator - The default checked indicator
 * @csspart status-message - The wrapper for the status messages
 * @csspart checked-message - The checked message
 * @csspart unchecked-message - The unchecked message
 * @fires change - Emits a custom change event when the checked state changes
 *
 * @public
 * @tagname jp-switch
 */
class JupyterSwitch extends CheckableFormAssociated(LitElement) {
  static styles = styles;

  /**
   * The nodes assigned to the default slot.
   *
   * @public
   */
  @state()
  defaultSlottedNodes: Node[] = [];

  constructor() {
    super();
    this.addEventListener('keypress', this._handleKeypress);
    this.addEventListener('click', this._handleClick);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'switch');
  }

  protected render(): unknown {
    return html`<label
        part="label"
        class=${this.defaultSlottedNodes.length
          ? 'label'
          : 'label label__hidden'}
        ><slot @slotchange=${this._handleDefaultSlotChange}></slot
      ></label>
      <div part="switch" class="switch">
        <slot name="switch"
          ><span class="checked-indicator" part="checked-indicator"></span
        ></slot>
      </div>
      <span class="status-message" part="status-message">
        <span class="checked-message" part="checked-message">
          <slot name="checked-message"></slot>
        </span>
        <span class="unchecked-message" part="unchecked-message">
          <slot name="unchecked-message"></slot>
        </span>
      </span>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    this.setAttribute('aria-checked', `${this.checked}`);
    this.setAttribute('aria-disabled', `${this.disabled}`);
    this.setAttribute('aria-readonly', `${this.readOnly}`);
    if (this.disabled) {
      this.removeAttribute('tabindex');
    } else {
      this.setAttribute('tabindex', '0');
    }
  }

  private _handleDefaultSlotChange(event: Event): void {
    this.defaultSlottedNodes = (
      event.target as HTMLSlotElement
    ).assignedNodes();
  }

  private _handleKeypress = (event: KeyboardEvent): void => {
    if (this.disabled || this.readOnly) {
      return;
    }
    switch (event.key) {
      case 'Enter':
      case ' ':
        this.checked = !this.checked;
        break;
    }
  };

  private _handleClick = (): void => {
    if (!this.disabled && !this.readOnly) {
      this.checked = !this.checked;
    }
  };
}

/**
 * A function that returns a {@link Switch} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-switch>`
 */
export const jpSwitch = litRegistry('switch', JupyterSwitch);

export { JupyterSwitch as Switch, styles as switchStyles };
