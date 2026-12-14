// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { buttonStyles as styles } from './button.styles.js';
import { Icon } from '../icon/index.js';
import {
  delegateAria,
  DelegatesAria,
  FormAssociated,
  litRegistry
} from '../utilities/lit/index.js';

/**
 * Scale locally an element.
 */
export type ButtonScale = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';

/**
 * Types of button appearance.
 * @public
 */
export type ButtonAppearance =
  | 'accent'
  | 'error'
  | 'lightweight'
  | 'neutral'
  | 'outline'
  | 'stealth';

/**
 * Button types.
 * @public
 */
export type ButtonType = 'submit' | 'reset' | 'button';

/**
 * Button class
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button | <button> element }.
 *
 * @slot start - Content which can be provided before the button content
 * @slot end - Content which can be provided after the button content
 * @slot - The default slot for button content
 * @csspart control - The button element
 * @csspart content - The element wrapping button content
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 *
 * @public
 * @tagname jp-button
 */
class JupyterButton extends DelegatesAria(FormAssociated(LitElement)) {
  static styles = styles;

  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

  /**
   * The appearance the button should have.
   *
   * @public
   * @remarks
   * HTML Attribute: appearance
   */
  @property({ reflect: true })
  appearance: ButtonAppearance = 'neutral';

  /**
   * Whether the button has a compact layout or not.
   *
   * @public
   * @remarks
   *
   * @deprecated Use {@link scale} `xsmall` instead
   * HTML Attribute: minimal
   */
  @property({ type: Boolean, reflect: true })
  minimal: boolean;

  /**
   * Scale the element compared to the theme size.
   *
   * @public
   * @remarks
   * HTML Attribute: scale
   */
  @property({ reflect: true })
  scale?: ButtonScale;

  /**
   * Determines if the element should receive document focus on page load.
   *
   * @public
   * @remarks
   * HTML Attribute: autofocus
   */
  @property({ type: Boolean, reflect: true })
  autofocus: boolean;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button | `<button>` element } for more details.
   *
   * @public
   * @remarks
   * HTML Attribute: formaction
   */
  @property({ reflect: true })
  formaction?: string;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button | `<button>` element } for more details.
   *
   * @public
   * @remarks
   * HTML Attribute: formenctype
   */
  @property({ reflect: true })
  formenctype?: string;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button | `<button>` element } for more details.
   *
   * @public
   * @remarks
   * HTML Attribute: formmethod
   */
  @property({ reflect: true })
  formmethod?: string;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button | `<button>` element } for more details.
   *
   * @public
   * @remarks
   * HTML Attribute: formnovalidate
   */
  @property({ type: Boolean, reflect: true })
  formnovalidate: boolean;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button | `<button>` element } for more details.
   *
   * @public
   * @remarks
   * HTML Attribute: formtarget
   */
  @property({ reflect: true })
  formtarget?: '_self' | '_blank' | '_parent' | '_top';

  /**
   * The value of the button; submitted with the name when the button
   * submits the form.
   *
   * @public
   * @remarks
   * HTML Attribute: value
   */
  @property()
  value = '';

  /**
   * The button type.
   *
   * @public
   * @remarks
   * HTML Attribute: type
   */
  @property({ reflect: true })
  type?: ButtonType;

  /**
   * ARIA state specific to buttons; forwarded to the inner button.
   *
   * @public
   * @remarks
   * HTML Attribute: aria-expanded
   */
  @property({ attribute: 'aria-expanded', reflect: true })
  ariaExpanded: string | null;

  /**
   * ARIA state specific to buttons; forwarded to the inner button.
   *
   * @public
   * @remarks
   * HTML Attribute: aria-pressed
   */
  @property({ attribute: 'aria-pressed', reflect: true })
  ariaPressed: string | null;

  /**
   * The nodes assigned to the default slot.
   *
   * @public
   */
  @state()
  defaultSlottedContent: Node[] = [];

  /**
   * The inner button element.
   *
   * @public
   */
  @query('.control')
  control: HTMLButtonElement;

  @state()
  private _hasStart = false;

  @state()
  private _hasEnd = false;

  @state()
  private _iconOnly = false;

  constructor() {
    super();
    // Capture phase on the host: executed before any listener on the
    // host or its ancestors in the bubbling phase.
    this.addEventListener('click', this._handleDisabledClick, true);
    this.addEventListener('click', this._handleClick);
  }

  protected render(): unknown {
    return html`<button
      class="control ${this._iconOnly ? 'icon-only' : ''}"
      part="control"
      ?autofocus=${this.autofocus}
      ?disabled=${this.disabled}
      ${delegateAria(this)}
    >
      <span
        part="start"
        class=${ifDefined(this._hasStart ? 'start' : undefined)}
        ><slot name="start" @slotchange=${this._handleStartChange}></slot
      ></span>
      <span class="content" part="content"
        ><slot @slotchange=${this._handleDefaultSlotChange}></slot
      ></span>
      <span part="end" class=${ifDefined(this._hasEnd ? 'end' : undefined)}
        ><slot name="end" @slotchange=${this._handleEndChange}></slot
      ></span>
    </button>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('defaultSlottedContent')) {
      this._iconOnly = this._isIconOnly();
    }
  }

  private _handleStartChange(event: Event): void {
    this._hasStart =
      (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleEndChange(event: Event): void {
    this._hasEnd = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleDefaultSlotChange(event: Event): void {
    this.defaultSlottedContent = (
      event.target as HTMLSlotElement
    ).assignedNodes();
  }

  /**
   * Whether the only slotted element is an icon.
   */
  private _isIconOnly(): boolean {
    const slottedElements = this.defaultSlottedContent.filter(
      x => x.nodeType === Node.ELEMENT_NODE
    );
    return (
      slottedElements.length === 1 &&
      (slottedElements[0] instanceof Icon ||
        slottedElements[0] instanceof SVGElement)
    );
  }

  /**
   * Prevent click events to propagate if the button is disabled.
   */
  private _handleDisabledClick = (event: MouseEvent): void => {
    if (this.disabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  /**
   * Submit or reset the parent form.
   *
   * The inner button is in the shadow DOM, so it is not associated with the
   * form of the host; the submission and reset must be triggered manually.
   */
  private _handleClick = (event: MouseEvent): void => {
    if (this.disabled || event.defaultPrevented) {
      return;
    }
    const form = this.form;
    if (!form) {
      return;
    }
    switch (this.type) {
      case 'submit':
        this._submit(form);
        break;
      case 'reset':
        form.reset();
        break;
    }
  };

  /**
   * Submit the form using a temporary native button as submitter, so that
   * the name, value and form* attributes are taken into account.
   */
  private _submit(form: HTMLFormElement): void {
    const submitter = document.createElement('button');
    submitter.type = 'submit';
    submitter.hidden = true;
    const attributes = [
      'name',
      'formaction',
      'formenctype',
      'formmethod',
      'formtarget'
    ] as const;
    for (const attribute of attributes) {
      const value = this[attribute];
      if (value) {
        submitter.setAttribute(attribute, value);
      }
    }
    if (this.name) {
      submitter.value = this.value;
    }
    submitter.formNoValidate = this.formnovalidate ?? false;
    form.append(submitter);
    try {
      form.requestSubmit(submitter);
    } finally {
      submitter.remove();
    }
  }
}

/**
 * A function that returns a {@link Button} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-button>`
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/delegatesFocus | delegatesFocus}
 */
export const jpButton = litRegistry('button', JupyterButton);

export { JupyterButton as Button };

export { styles as buttonStyles };
