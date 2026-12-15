// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { switchStyles as styles } from './switch.styles.js';
import { FormAssociated, litRegistry } from '../utilities/lit/index.js';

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
class JupyterSwitch extends FormAssociated(LitElement) {
  static styles = styles;

  /**
   * When true, the control will be immutable by user interaction.
   *
   * @public
   * @remarks
   * HTML Attribute: readonly
   */
  @property({ attribute: 'readonly', type: Boolean, reflect: true })
  readOnly = false;

  /**
   * Require the switch to be checked prior to form submission.
   *
   * @public
   * @remarks
   * HTML Attribute: required
   */
  @property({ type: Boolean, reflect: true })
  required = false;

  /**
   * The value submitted with the form when the switch is checked.
   * Default to "on" to reach parity with input[type="checkbox"].
   *
   * @public
   * @remarks
   * HTML Attribute: value
   */
  @property()
  value = 'on';

  /**
   * The default checked state of the switch; the checked state is reset to it
   * when the form is reset.
   *
   * @public
   * @remarks
   * HTML Attribute: checked
   */
  @property({ attribute: 'checked', type: Boolean, reflect: true })
  defaultChecked = false;

  /**
   * The checked state of the switch.
   *
   * @public
   */
  @property({ attribute: false })
  get checked(): boolean {
    return this._checked;
  }
  set checked(next: boolean) {
    this._dirtyChecked = true;
    this._setChecked(!!next);
  }

  /**
   * The nodes assigned to the default slot.
   *
   * @public
   */
  @state()
  defaultSlottedNodes: Node[] = [];

  private _checked = false;

  private _dirtyChecked = false;

  /**
   * Native checkbox used to compute the validity state and message.
   */
  private _validationProxy = Object.assign(document.createElement('input'), {
    type: 'checkbox'
  });

  constructor() {
    super();
    this.addEventListener('keypress', this._handleKeypress);
    this.addEventListener('click', this._handleClick);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'switch');
  }

  /**
   * Called when the parent form is reset.
   *
   * @internal
   */
  formResetCallback(): void {
    this._setChecked(this.defaultChecked);
    this._dirtyChecked = false;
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

  protected willUpdate(changedProperties: PropertyValues<this>): void {
    super.willUpdate(changedProperties);
    // Follow the default checked state as long as the checked state has not
    // been changed.
    if (changedProperties.has('defaultChecked') && !this._dirtyChecked) {
      this._setChecked(this.defaultChecked);
    }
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

    this.elementInternals.setFormValue(this.checked ? this.value : null);
    this._validate();
  }

  /**
   * Update the checked state without marking it as changed by the user.
   */
  private _setChecked(next: boolean): void {
    const previous = this._checked;
    if (previous === next) {
      return;
    }
    this._checked = next;
    this.requestUpdate('checked', previous);
    if (this.hasUpdated) {
      this.dispatchEvent(
        new CustomEvent('change', {
          bubbles: true,
          composed: true,
          cancelable: true
        })
      );
    }
  }

  private _validate(): void {
    const proxy = this._validationProxy;
    proxy.required = this.required;
    proxy.checked = this.checked;
    this.elementInternals.setValidity(proxy.validity, proxy.validationMessage);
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
