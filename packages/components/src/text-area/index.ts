// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { textAreaStyles as styles } from './text-area.styles.js';
import {
  delegateAria,
  DelegatesAria,
  FormAssociated,
  litRegistry,
  optionalNumberConverter
} from '../utilities/lit/index.js';

/**
 * Text area appearances
 * @public
 */
export type TextAreaAppearance = 'filled' | 'outline';

/**
 * Text area resize modes
 * @public
 */
export type TextAreaResize = 'none' | 'both' | 'horizontal' | 'vertical';

/**
 * Textarea class
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea | <textarea> element }.
 *
 * @slot - The default slot for the label
 * @csspart label - The label
 * @csspart control - The textarea element
 * @fires change - Emits a custom 'change' event when the textarea emits a change event
 * @fires input - Fires an 'input' event when the value has changed
 * @fires select - Emits a custom 'select' event when the text is selected with the `select()` method
 *
 * @public
 * @tagname jp-text-area
 */
class JupyterTextArea extends DelegatesAria(FormAssociated(LitElement)) {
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
  appearance: TextAreaAppearance = 'outline';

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
   * The resize mode of the element.
   *
   * @public
   * @remarks
   * HTML Attribute: resize
   */
  @property({ reflect: true })
  resize: TextAreaResize = 'none';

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
   * Sets the placeholder value of the element, generally used to provide a hint to the user.
   *
   * @public
   * @remarks
   * HTML Attribute: placeholder
   */
  @property({ reflect: true })
  placeholder?: string;

  /**
   * Sizes the element horizontally by a number of character columns.
   *
   * The attribute is not reflected: the width is only set from the
   * number of columns when the attribute is set.
   *
   * @public
   * @remarks
   * HTML Attribute: cols
   */
  @property({ converter: optionalNumberConverter })
  cols?: number = 20;

  /**
   * Sizes the element vertically by a number of character rows.
   *
   * The attribute is not reflected: the height is only set from the
   * number of rows when the attribute is set.
   *
   * @public
   * @remarks
   * HTML Attribute: rows
   */
  @property({ converter: optionalNumberConverter })
  rows?: number;

  /**
   * Sets if the element is eligible for spell checking
   * but the UA.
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
   * The inner textarea element.
   *
   * @public
   */
  @query('.control')
  control: HTMLTextAreaElement;

  private _value = '';

  private _dirtyValue = false;

  /**
   * Selects all the text in the text area.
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
      <textarea
        part="control"
        class="control"
        id="control"
        ?autofocus=${this.autofocus}
        cols=${ifDefined(this.cols)}
        ?disabled=${this.disabled}
        list=${ifDefined(this.list ?? undefined)}
        maxlength=${ifDefined(this.maxlength)}
        minlength=${ifDefined(this.minlength)}
        placeholder=${ifDefined(this.placeholder ?? undefined)}
        ?readonly=${this.readOnly}
        ?required=${this.required}
        rows=${ifDefined(this.rows)}
        ?spellcheck=${this.spellcheck}
        .value=${live(this.value)}
        @input=${this._handleTextInput}
        @change=${this._handleChange}
        ${delegateAria(this)}
      ></textarea>`;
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
   * Mirror the validity of the inner textarea on the host.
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

  private _emit(type: string): void {
    this.dispatchEvent(
      new CustomEvent(type, { bubbles: true, composed: true, cancelable: true })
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
}

/**
 * A function that returns a {@link TextArea} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-text-area>`
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/delegatesFocus | delegatesFocus}
 */
export const jpTextArea = litRegistry('text-area', JupyterTextArea);

export { JupyterTextArea as TextArea, styles as textAreaStyles };
