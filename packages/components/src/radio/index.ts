// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { state } from 'lit/decorators.js';
import { radioStyles as styles } from './radio.styles.js';
import {
  CheckableFormAssociated,
  litRegistry
} from '../utilities/lit/index.js';

/**
 * Radio class
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#radio | ARIA radio }.
 *
 * Inside a radio group, the group is responsible for the checked state and
 * the focus navigation (tabindex) of its radios.
 *
 * @slot checked-indicator - The checked indicator
 * @slot - The default slot for the label
 * @csspart control - The element representing the visual radio control
 * @csspart checked-indicator - The default checked indicator
 * @csspart label - The label
 * @fires change - Emits a custom change event when the checked state changes
 *
 * @public
 * @tagname jp-radio
 */
class JupyterRadio extends CheckableFormAssociated(LitElement) {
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
    this.setAttribute('role', 'radio');
    // The radio group manages the tabindex of its radios.
    if (
      this.parentElement?.getAttribute('role') !== 'radiogroup' &&
      this.getAttribute('tabindex') === null &&
      !this.disabled
    ) {
      this.setAttribute('tabindex', '0');
    }
  }

  protected shouldFollowDefaultChecked(): boolean {
    // The radio group manages the checked state of its radios.
    return this.closest('[role=radiogroup]') === null;
  }

  protected render(): unknown {
    return html`<div part="control" class="control">
        <slot name="checked-indicator">
          <div part="checked-indicator" class="checked-indicator"></div>
        </slot>
      </div>
      <label
        part="label"
        class=${this.defaultSlottedNodes.length
          ? 'label'
          : 'label label__hidden'}
        ><slot @slotchange=${this._handleDefaultSlotChange}></slot
      ></label>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    this.setAttribute('aria-checked', `${this.checked}`);
    this.setAttribute('aria-required', `${this.required}`);
    this.setAttribute('aria-disabled', `${this.disabled}`);
    this.setAttribute('aria-readonly', `${this.readOnly}`);
  }

  private _handleDefaultSlotChange(event: Event): void {
    this.defaultSlottedNodes = (
      event.target as HTMLSlotElement
    ).assignedNodes();
  }

  private _handleKeypress = (event: KeyboardEvent): void => {
    switch (event.key) {
      case ' ':
        if (!this.checked && !this.readOnly) {
          this.checked = true;
        }
        break;
    }
  };

  private _handleClick = (): void => {
    if (!this.disabled && !this.readOnly && !this.checked) {
      this.checked = true;
    }
  };
}

/**
 * A function that returns a {@link Radio} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-radio>`
 */
export const jpRadio = litRegistry('radio', JupyterRadio);

export { JupyterRadio as Radio, styles as radioStyles };
