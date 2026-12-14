// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import type { LitElement } from 'lit';
import { property } from 'lit/decorators.js';

/**
 * Constructor type for mixins.
 *
 * @internal
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Constructor<T = object> = new (...args: any[]) => T;

/**
 * Public interface of the {@link FormAssociated} mixin.
 *
 * @public
 */
export declare class FormAssociatedElement {
  /**
   * Whether the element is disabled.
   *
   * @remarks
   * HTML Attribute: disabled
   */
  disabled: boolean;
  /**
   * The id of the form the element is associated with.
   *
   * @remarks
   * HTML Attribute: form
   */
  formId?: string;
  /**
   * The name of the element, used when submitting the form.
   *
   * @remarks
   * HTML Attribute: name
   */
  name?: string;
  /**
   * The form the element is associated with.
   */
  readonly form: HTMLFormElement | null;
  /**
   * The labels associated with the element.
   */
  readonly labels: ReadonlyArray<Node>;
  /**
   * The validity state of the element.
   */
  readonly validity: ValidityState;
  /**
   * The validation message of the element.
   */
  readonly validationMessage: string;
  /**
   * Whether the element is a candidate for constraint validation.
   */
  readonly willValidate: boolean;
  /**
   * Check the validity of the element.
   */
  checkValidity(): boolean;
  /**
   * Check the validity of the element and report it to the user.
   */
  reportValidity(): boolean;
  /**
   * Called when the disabled state of an ancestor fieldset changes.
   */
  formDisabledCallback(disabled: boolean): void;
  /**
   * The element internals, giving access to the form association API.
   */
  protected readonly elementInternals: ElementInternals;
}

/**
 * Mixin for the form-associated custom elements.
 *
 * It associates the element with its form using the native
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals | ElementInternals}
 * API, and provides the properties and methods common to all form controls:
 * `disabled`, `form` (attribute), `name`, `form` (property), `labels` and the
 * validation API.
 *
 * Handling the value submitted with the form (`elementInternals.setFormValue`)
 * is left to the elements, as it depends on their semantic.
 *
 * @param superClass - The class to extend
 * @returns The extended class
 *
 * @public
 */
export const FormAssociated = <T extends Constructor<LitElement>>(
  superClass: T
) => {
  class FormAssociatedElementImpl extends superClass {
    /**
     * The element is form-associated.
     *
     * @internal
     */
    static formAssociated = true;

    @property({ type: Boolean, reflect: true })
    disabled = false;

    @property({ attribute: 'form', reflect: true })
    formId?: string;

    @property({ reflect: true })
    name?: string;

    protected readonly elementInternals: ElementInternals;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    constructor(...args: any[]) {
      super(...args);
      this.elementInternals = this.attachInternals();
    }

    get form(): HTMLFormElement | null {
      return this.elementInternals.form;
    }

    get labels(): ReadonlyArray<Node> {
      return Object.freeze(Array.from(this.elementInternals.labels));
    }

    get validity(): ValidityState {
      return this.elementInternals.validity;
    }

    get validationMessage(): string {
      return this.elementInternals.validationMessage;
    }

    get willValidate(): boolean {
      return this.elementInternals.willValidate;
    }

    checkValidity(): boolean {
      return this.elementInternals.checkValidity();
    }

    reportValidity(): boolean {
      return this.elementInternals.reportValidity();
    }

    formDisabledCallback(disabled: boolean): void {
      this.disabled = disabled;
    }
  }

  return FormAssociatedElementImpl as unknown as Constructor<FormAssociatedElement> &
    T;
};
