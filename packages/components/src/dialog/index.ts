// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, nothing, PropertyValues } from 'lit';
import { property, query } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { isTabbable } from 'tabbable';
import { dialogStyles as styles } from './dialog.styles.js';
import { booleanConverter, litRegistry } from '../utilities/lit/index.js';

/**
 * Dialog class
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#dialog | ARIA dialog }.
 *
 * @slot - The default slot for the dialog content
 * @csspart positioning-region - A wrapping element used to center the dialog and position the modal overlay
 * @csspart overlay - The modal dialog overlay
 * @csspart control - The dialog element
 * @fires cancel - Fires a custom 'cancel' event when the modal overlay is clicked or Escape is pressed
 * @fires dismiss - Fires a custom 'dismiss' event when the modal overlay is clicked or Escape is pressed
 * @fires close - Fires a custom 'close' event when the dialog is hidden
 *
 * @public
 * @tagname jp-dialog
 */
class JupyterDialog extends LitElement {
  static styles = styles;

  /**
   * Indicates the element is modal. When modal, user mouse interaction will be
   * limited to the contents of the element by a modal overlay. Clicks on the
   * overlay will cause the dialog to emit a "dismiss" event.
   *
   * @public
   * @remarks
   * HTML Attribute: modal
   */
  @property({ converter: booleanConverter, reflect: true })
  modal = true;

  /**
   * The hidden state of the element.
   *
   * @public
   * @remarks
   * HTML Attribute: hidden
   */
  @property({ type: Boolean, reflect: true })
  hidden = false;

  /**
   * Indicates that the dialog should trap focus.
   *
   * @public
   * @remarks
   * HTML Attribute: trap-focus
   */
  @property({
    attribute: 'trap-focus',
    converter: booleanConverter,
    reflect: true
  })
  trapFocus = true;

  /**
   * The id of the element describing the dialog.
   *
   * @public
   * @remarks
   * HTML Attribute: aria-describedby
   */
  @property({ attribute: 'aria-describedby', reflect: true })
  ariaDescribedby: string | null;

  /**
   * The id of the element labeling the dialog.
   *
   * @public
   * @remarks
   * HTML Attribute: aria-labelledby
   */
  @property({ attribute: 'aria-labelledby', reflect: true })
  ariaLabelledby: string | null;

  /**
   * The label of the dialog.
   *
   * @public
   * @remarks
   * HTML Attribute: aria-label
   */
  @property({ attribute: 'aria-label', reflect: true })
  ariaLabel: string | null;

  /**
   * The dialog element.
   *
   * @internal
   */
  @query('.control')
  dialog!: HTMLDivElement;

  /**
   * Whether the dialog is trapping the focus.
   *
   * @internal
   */
  isTrappingFocus = false;

  /**
   * The method to show the dialog.
   *
   * @public
   */
  show(): void {
    this.hidden = false;
  }

  /**
   * The method to hide the dialog.
   *
   * @public
   */
  hide(): void {
    this.hidden = true;
    // implement `<dialog>` interface
    this._emit('close');
  }

  /**
   * Emit the dismiss and cancel events.
   *
   * @internal
   */
  dismiss(): void {
    this._emit('dismiss');
    // implement `<dialog>` interface
    this._emit('cancel');
  }

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('keydown', this._handleDocumentKeydown);
    if (this.hasUpdated) {
      // Reconnected element: `updated` is not called again.
      this._updateTrapFocus();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._handleDocumentKeydown);
    this._updateTrapFocus(false);
  }

  protected render(): unknown {
    return html`<div class="positioning-region" part="positioning-region">
      ${this.modal
        ? html`<div
            class="overlay"
            part="overlay"
            role="presentation"
            @click=${this.dismiss}
          ></div>`
        : nothing}
      <div
        role="dialog"
        tabindex="-1"
        class="control"
        part="control"
        aria-modal=${this.modal}
        aria-describedby=${ifDefined(this.ariaDescribedby ?? undefined)}
        aria-labelledby=${ifDefined(this.ariaLabelledby ?? undefined)}
        aria-label=${ifDefined(this.ariaLabel ?? undefined)}
      >
        <slot></slot>
      </div>
    </div>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('hidden') || changedProperties.has('trapFocus')) {
      this._updateTrapFocus();
    }
  }

  private _emit(type: string): void {
    this.dispatchEvent(
      new CustomEvent(type, { bubbles: true, composed: true, cancelable: true })
    );
  }

  private _handleDocumentKeydown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || this.hidden) {
      return;
    }
    switch (event.key) {
      case 'Escape':
        this.dismiss();
        event.preventDefault();
        break;
      case 'Tab':
        this._handleTabKeyDown(event);
        break;
    }
  };

  private _handleDocumentFocus = (event: FocusEvent): void => {
    if (
      !event.defaultPrevented &&
      this._shouldForceFocus(event.target as Element)
    ) {
      this._focusFirstElement();
      event.preventDefault();
    }
  };

  private _handleTabKeyDown(event: KeyboardEvent): void {
    if (!this.trapFocus || this.hidden) {
      return;
    }
    const bounds = this._getTabQueueBounds();
    if (bounds.length === 0) {
      return;
    }
    if (bounds.length === 1) {
      // keep focus on single element
      bounds[0].focus();
      event.preventDefault();
      return;
    }
    if (event.shiftKey && event.target === bounds[0]) {
      bounds[bounds.length - 1].focus();
      event.preventDefault();
    } else if (!event.shiftKey && event.target === bounds[bounds.length - 1]) {
      bounds[0].focus();
      event.preventDefault();
    }
  }

  private _getTabQueueBounds(): HTMLElement[] {
    return JupyterDialog.reduceTabbableItems([], this);
  }

  /**
   * Focus on the first element of the tab queue.
   */
  private _focusFirstElement(): void {
    const bounds = this._getTabQueueBounds();
    if (bounds.length > 0) {
      bounds[0].focus();
    } else if (this.dialog instanceof HTMLElement) {
      this.dialog.focus();
    }
  }

  /**
   * Focus should only be forced if it has not already been brought to the dialog.
   */
  private _shouldForceFocus(currentFocusElement: Element | null): boolean {
    return this.isTrappingFocus && !this.contains(currentFocusElement);
  }

  private _updateTrapFocus(shouldTrapFocusOverride?: boolean): void {
    const shouldTrapFocus =
      shouldTrapFocusOverride ?? (this.trapFocus && !this.hidden);
    if (shouldTrapFocus && !this.isTrappingFocus) {
      this.isTrappingFocus = true;
      // Add an event listener for focusin events if we are trapping focus
      document.addEventListener('focusin', this._handleDocumentFocus);
      requestAnimationFrame(() => {
        if (this._shouldForceFocus(document.activeElement)) {
          this._focusFirstElement();
        }
      });
    } else if (!shouldTrapFocus && this.isTrappingFocus) {
      this.isTrappingFocus = false;
      // remove event listener if we are not trapping focus
      document.removeEventListener('focusin', this._handleDocumentFocus);
    }
  }

  /**
   * Reduce a collection to only its focusable elements.
   *
   * @param elements - Collection of elements to reduce
   * @param element - The current element
   *
   * @internal
   */
  static reduceTabbableItems(
    elements: HTMLElement[],
    element: Element
  ): HTMLElement[] {
    if (element.getAttribute('tabindex') === '-1') {
      return elements;
    }
    if (
      isTabbable(element) ||
      (JupyterDialog.isFocusDelegatingElement(element) &&
        JupyterDialog.hasTabbableShadow(element))
    ) {
      elements.push(element as HTMLElement);
      return elements;
    }
    if (element.childElementCount) {
      return elements.concat(
        Array.from(element.children).reduce(
          JupyterDialog.reduceTabbableItems,
          []
        )
      );
    }
    return elements;
  }

  /**
   * Test if the element delegates the focus to its shadow DOM (FAST or Lit
   * component with `delegatesFocus`).
   *
   * @param element - The element to check
   *
   * @internal
   */
  static isFocusDelegatingElement(element: Element): boolean {
    return !!element.shadowRoot?.delegatesFocus;
  }

  /**
   * Test if the element has a focusable shadow
   *
   * @param element - The element to check
   *
   * @internal
   */
  static hasTabbableShadow(element: Element): boolean {
    return Array.from(element.shadowRoot?.querySelectorAll('*') ?? []).some(x =>
      isTabbable(x)
    );
  }
}

/**
 * A function that returns a {@link Dialog} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-dialog>`
 */
export const jpDialog = litRegistry('dialog', JupyterDialog);

export { JupyterDialog as Dialog, styles as dialogStyles };
