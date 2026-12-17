// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { checkboxStyles as styles } from './checkbox.styles.js';
import {
  CheckableFormAssociated,
  DefinitionContent,
  getDefinitionOptions,
  litRegistry
} from '../utilities/lit/index.js';

/**
 * Checkbox definition options
 *
 * The indicators replace the default ones; to keep the default styling
 * (e.g. the indicator displayed only in its state), set the
 * `checked-indicator` and `indeterminate-indicator` classes on them.
 *
 * @public
 */
export interface CheckboxOptions {
  /**
   * The checked indicator
   */
  checkedIndicator: DefinitionContent;
  /**
   * The indeterminate indicator
   */
  indeterminateIndicator: DefinitionContent;
}

/**
 * Checkbox class
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#checkbox | ARIA checkbox }.
 *
 * @slot checked-indicator - The checked indicator
 * @slot indeterminate-indicator - The indeterminate indicator
 * @slot - The default slot for the label
 * @csspart control - The element representing the visual checkbox control
 * @csspart checked-indicator - The default checked indicator
 * @csspart indeterminate-indicator - The default indeterminate indicator
 * @csspart label - The label
 * @fires change - Emits a custom change event when the checked state changes
 *
 * @public
 * @tagname jp-checkbox
 */
class JupyterCheckbox extends CheckableFormAssociated(LitElement) {
  static styles = styles;

  /**
   * The default definition options.
   *
   * @internal
   */
  static definitionOptions: CheckboxOptions = {
    checkedIndicator: html`<svg
      part="checked-indicator"
      class="checked-indicator"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M8.143 12.6697L15.235 4.5L16.8 5.90363L8.23812 15.7667L3.80005 11.2556L5.27591 9.7555L8.143 12.6697Z"
      />
    </svg>`,
    indeterminateIndicator: html`<div
      part="indeterminate-indicator"
      class="indeterminate-indicator"
    ></div>`
  };

  /**
   * The indeterminate state of the control; it is reset when the checked
   * state is changed by the user. The `indeterminate` class is set on the
   * element when true.
   *
   * @public
   */
  @property({ attribute: false })
  indeterminate = false;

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
    this.setAttribute('role', 'checkbox');
  }

  protected render(): unknown {
    const { checkedIndicator, indeterminateIndicator } =
      getDefinitionOptions<CheckboxOptions>(this);
    return html`<div part="control" class="control">
        <slot name="checked-indicator">${checkedIndicator}</slot>
        <slot name="indeterminate-indicator">${indeterminateIndicator}</slot>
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
    if (this.disabled) {
      this.removeAttribute('tabindex');
    } else {
      this.setAttribute('tabindex', '0');
    }
    if (changedProperties.has('indeterminate')) {
      this.classList.toggle('indeterminate', this.indeterminate);
    }
  }

  private _handleDefaultSlotChange(event: Event): void {
    this.defaultSlottedNodes = (
      event.target as HTMLSlotElement
    ).assignedNodes();
  }

  private _handleKeypress = (event: KeyboardEvent): void => {
    if (this.readOnly) {
      return;
    }
    switch (event.key) {
      case ' ':
        this._toggle();
        break;
    }
  };

  private _handleClick = (): void => {
    if (!this.disabled && !this.readOnly) {
      this._toggle();
    }
  };

  private _toggle(): void {
    this.indeterminate = false;
    this.checked = !this.checked;
  }
}

/**
 * A function that returns a {@link Checkbox} registration for configuring the component with a DesignSystem.
 *
 * The indicators can be customized with the {@link CheckboxOptions}, e.g.
 *
 * ```ts
 * jpCheckbox({
 *   checkedIndicator: html`<span class="checked-indicator">✓</span>`
 * });
 * ```
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-checkbox>`
 */
export const jpCheckbox = litRegistry<CheckboxOptions>(
  'checkbox',
  JupyterCheckbox
);

export { JupyterCheckbox as Checkbox, styles as checkboxStyles };
