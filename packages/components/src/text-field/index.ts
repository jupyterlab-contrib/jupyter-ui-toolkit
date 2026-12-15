// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { textFieldStyles as styles } from './text-field.styles.js';
import {
  delegateAria,
  DelegatesAria,
  FormAssociated,
  litRegistry,
  nullableNumberConverter
} from '../utilities/lit/index.js';

/**
 * Text field appearances
 * @public
 */
export type TextFieldAppearance = 'filled' | 'outline';

/**
 * Text field sub-types
 * @public
 */
export type TextFieldType = 'email' | 'password' | 'tel' | 'text' | 'url';

/**
 * Text field class
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/text | <input type="text" /> element }.
 *
 * @slot start - Content which can be provided before the input
 * @slot end - Content which can be provided after the input
 * @slot - The default slot for the label
 * @csspart label - The label
 * @csspart root - The element wrapping the control, including start and end slots
 * @csspart control - The text field element
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 * @fires change - Fires a custom 'change' event when the value has been committed
 * @fires input - Fires an 'input' event when the value has changed
 * @fires select - Emits a custom 'select' event when the text is selected with the `select()` method
 *
 * @public
 * @tagname jp-text-field
 */
class JupyterTextField extends DelegatesAria(FormAssociated(LitElement)) {
  static styles = styles;

  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

  /**
   * The appearance of the element.
   *
   * @public
   * @remarks
   * HTML Attribute: appearance
   */
  @property({ reflect: true })
  appearance: TextFieldAppearance = 'outline';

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
   * Indicates that this element should get focus after the page finishes loading.
   *
   * @public
   * @remarks
   * HTML Attribute: autofocus
   */
  @property({ type: Boolean, reflect: true })
  autofocus: boolean;

  /**
   * Sets the placeholder value of the element, generally used to provide a hint to the user.
   *
   * @public
   * @remarks
   * HTML Attribute: placeholder
   */
  @property({ reflect: true })
  placeholder?: string;

  /**
   * Allows setting a type or mode of text.
   *
   * @public
   * @remarks
   * HTML Attribute: type
   */
  @property({ reflect: true })
  type: TextFieldType = 'text';

  /**
   * Allows associating a {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist | datalist} to the element by id.
   *
   * @public
   * @remarks
   * HTML Attribute: list
   */
  @property({ reflect: true })
  list?: string;

  /**
   * The maximum number of characters a user can enter.
   *
   * @public
   * @remarks
   * HTML Attribute: maxlength
   */
  @property({ converter: nullableNumberConverter, reflect: true })
  maxlength?: number | null;

  /**
   * The minimum number of characters a user can enter.
   *
   * @public
   * @remarks
   * HTML Attribute: minlength
   */
  @property({ converter: nullableNumberConverter, reflect: true })
  minlength?: number | null;

  /**
   * A regular expression that the value must match to pass validation.
   *
   * @public
   * @remarks
   * HTML Attribute: pattern
   */
  @property({ reflect: true })
  pattern?: string;

  /**
   * Sets the width of the element to a specified number of characters.
   *
   * @public
   * @remarks
   * HTML Attribute: size
   */
  @property({ converter: nullableNumberConverter, reflect: true })
  size?: number | null;

  /**
   * Controls whether or not to enable spell checking for the input field, or if the default spell checking configuration should be used.
   *
   * @public
   * @remarks
   * HTML Attribute: spellcheck
   */
  @property({ type: Boolean, reflect: true })
  spellcheck: boolean;

  /**
   * Require the field to be completed prior to form submission.
   *
   * @public
   * @remarks
   * HTML Attribute: required
   */
  @property({ type: Boolean, reflect: true })
  required = false;

  /**
   * The initial value of the element; the current value is reset to it
   * when the form is reset.
   *
   * @public
   * @remarks
   * HTML Attribute: value
   */
  @property({ attribute: 'value' })
  initialValue = '';

  /**
   * The current value of the element.
   *
   * @public
   */
  @property({ attribute: false })
  get value(): string {
    return this._value;
  }
  set value(next: string) {
    const previous = this._value;
    this._value = next ?? '';
    this._dirtyValue = true;
    this.requestUpdate('value', previous);
  }

  /**
   * The nodes assigned to the default slot.
   *
   * @public
   */
  @state()
  defaultSlottedNodes: Node[] = [];

  /**
   * The inner input element.
   *
   * @public
   */
  @query('.control')
  control: HTMLInputElement;

  @state()
  private _hasStart = false;

  @state()
  private _hasEnd = false;

  private _value = '';

  private _dirtyValue = false;

  constructor() {
    super();
    this.addEventListener('keypress', this._handleKeypress);
  }

  /**
   * Selects all the text in the text field.
   *
   * @public
   */
  select(): void {
    this.control?.select();
    // The select event does not cross the shadow DOM boundary.
    this._emit('select');
  }

  /**
   * Called when the parent form is reset.
   *
   * @internal
   */
  formResetCallback(): void {
    this.value = this.initialValue;
    this._dirtyValue = false;
  }

  protected render(): unknown {
    return html`<label
        part="label"
        for="control"
        class=${this.defaultSlottedNodes.length
          ? 'label'
          : 'label label__hidden'}
        ><slot @slotchange=${this._handleDefaultSlotChange}></slot
      ></label>
      <div class="root" part="root">
        <span
          part="start"
          class=${ifDefined(this._hasStart ? 'start' : undefined)}
          ><slot name="start" @slotchange=${this._handleStartChange}></slot
        ></span>
        <input
          class="control"
          part="control"
          id="control"
          @input=${this._handleTextInput}
          @change=${this._handleChange}
          ?autofocus=${this.autofocus}
          ?disabled=${this.disabled}
          list=${ifDefined(this.list ?? undefined)}
          maxlength=${ifDefined(this.maxlength ?? undefined)}
          minlength=${ifDefined(this.minlength ?? undefined)}
          pattern=${ifDefined(this.pattern ?? undefined)}
          placeholder=${ifDefined(this.placeholder ?? undefined)}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          size=${ifDefined(this.size ?? undefined)}
          ?spellcheck=${this.spellcheck}
          .value=${live(this.value)}
          type=${this.type}
          ${delegateAria(this)}
        />
        <span part="end" class=${ifDefined(this._hasEnd ? 'end' : undefined)}
          ><slot name="end" @slotchange=${this._handleEndChange}></slot
        ></span>
      </div>`;
  }

  protected willUpdate(changedProperties: PropertyValues<this>): void {
    super.willUpdate(changedProperties);
    // Follow the initial value as long as the value has not been changed.
    if (changedProperties.has('initialValue') && !this._dirtyValue) {
      this.value = this.initialValue;
      this._dirtyValue = false;
    }
  }

  protected firstUpdated(changedProperties: PropertyValues<this>): void {
    super.firstUpdated(changedProperties);
    if (this.autofocus) {
      this.focus();
    }
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('value')) {
      this.elementInternals.setFormValue(this.value);
    }
    this._validate();
  }

  /**
   * Mirror the validity of the inner input on the host.
   */
  private _validate(): void {
    const control = this.control;
    if (!control) {
      return;
    }
    this.elementInternals.setValidity(
      control.validity,
      control.validationMessage,
      control
    );
  }

  private _handleTextInput(): void {
    this.value = this.control.value;
  }

  /**
   * The change event is not composed: it does not cross the shadow DOM
   * boundary and must be re-emitted from the host.
   */
  private _handleChange(): void {
    this._emit('change');
  }

  private _handleDefaultSlotChange(event: Event): void {
    this.defaultSlottedNodes = (event.target as HTMLSlotElement)
      .assignedNodes()
      .filter(
        node =>
          node.nodeType !== Node.TEXT_NODE || !!node.textContent?.trim().length
      );
  }

  private _handleStartChange(event: Event): void {
    this._hasStart =
      (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleEndChange(event: Event): void {
    this._hasEnd = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  /**
   * Implicit submission of the parent form on Enter.
   */
  private _handleKeypress = (event: KeyboardEvent): void => {
    if (event.key === 'Enter' && this.form instanceof HTMLFormElement) {
      const defaultButton =
        this.form.querySelector<HTMLElement>('[type=submit]');
      defaultButton?.click();
    }
  };

  private _emit(type: string): void {
    this.dispatchEvent(
      new CustomEvent(type, { bubbles: true, composed: true, cancelable: true })
    );
  }
}

/**
 * A function that returns a {@link TextField} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-text-field>`
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/delegatesFocus | delegatesFocus}
 */
export const jpTextField = litRegistry('text-field', JupyterTextField);

export { JupyterTextField as TextField, styles as textFieldStyles };
