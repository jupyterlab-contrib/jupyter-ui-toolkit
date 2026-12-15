// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues, TemplateResult } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import {
  delegateAria,
  DelegatesAria,
  FormAssociated,
  optionalNumberConverter
} from '../utilities/lit/index.js';

/**
 * Base class of the text input components (text field and search).
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/text | <input type="text" /> element }.
 *
 * The subclasses define the content of the root element, between the start
 * and end slots, with {@link BaseTextField.renderControl}.
 *
 * @slot start - Content which can be provided before the input
 * @slot end - Content which can be provided after the input
 * @slot - The default slot for the label
 * @csspart label - The label
 * @csspart root - The element wrapping the control, including start and end slots
 * @csspart control - The input element
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 * @fires change - Fires a custom 'change' event when the value has been committed
 * @fires input - Fires an 'input' event when the value has changed
 *
 * @public
 */
export class BaseTextField extends DelegatesAria(FormAssociated(LitElement)) {
  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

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
  @property({ converter: optionalNumberConverter, reflect: true })
  maxlength?: number;

  /**
   * The minimum number of characters a user can enter.
   *
   * @public
   * @remarks
   * HTML Attribute: minlength
   */
  @property({ converter: optionalNumberConverter, reflect: true })
  minlength?: number;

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
  @property({ converter: optionalNumberConverter, reflect: true })
  size?: number;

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
   * The element wrapping the control, including start and end slots.
   *
   * @public
   */
  @query('.root')
  root: HTMLDivElement;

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
        ${this.renderControl()}
        <span part="end" class=${ifDefined(this._hasEnd ? 'end' : undefined)}
          ><slot name="end" @slotchange=${this._handleEndChange}></slot
        ></span>
      </div>`;
  }

  /**
   * Render the content of the root element, between the start and end slots.
   *
   * By default, render a text input.
   */
  protected renderControl(): unknown {
    return this.renderInput('text');
  }

  /**
   * Render the inner input element.
   *
   * @param type - The input type
   */
  protected renderInput(type: string): TemplateResult {
    return html`<input
      class="control"
      part="control"
      id="control"
      @input=${this.handleTextInput}
      @change=${this.handleChange}
      ?autofocus=${this.autofocus}
      ?disabled=${this.disabled}
      list=${ifDefined(this.list ?? undefined)}
      maxlength=${ifDefined(this.maxlength)}
      minlength=${ifDefined(this.minlength)}
      pattern=${ifDefined(this.pattern ?? undefined)}
      placeholder=${ifDefined(this.placeholder ?? undefined)}
      ?readonly=${this.readOnly}
      ?required=${this.required}
      size=${ifDefined(this.size)}
      ?spellcheck=${this.spellcheck}
      .value=${live(this.value)}
      type=${type}
      ${delegateAria(this)}
    />`;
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
   * Handles the inner input `input` event.
   *
   * @internal
   */
  protected handleTextInput(): void {
    this.value = this.control.value;
  }

  /**
   * The change event is not composed: it does not cross the shadow DOM
   * boundary and must be re-emitted from the host.
   *
   * @internal
   */
  protected handleChange(): void {
    this.emit('change');
  }

  /**
   * Dispatch a custom event from the host.
   *
   * @param type - The event type
   */
  protected emit(type: string): void {
    this.dispatchEvent(
      new CustomEvent(type, { bubbles: true, composed: true, cancelable: true })
    );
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
}
