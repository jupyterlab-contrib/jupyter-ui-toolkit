// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import type { LitElement, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import {
  type Constructor,
  FormAssociated,
  FormAssociatedElement
} from './form-associated.js';

/**
 * Public interface of the {@link CheckableFormAssociated} mixin.
 *
 * @public
 */
export declare class CheckableFormAssociatedElement extends FormAssociatedElement {
  /**
   * When true, the control will be immutable by user interaction.
   *
   * @remarks
   * HTML Attribute: readonly
   */
  readOnly: boolean;
  /**
   * Require the control to be checked prior to form submission.
   *
   * @remarks
   * HTML Attribute: required
   */
  required: boolean;
  /**
   * The value submitted with the form when the control is checked.
   *
   * @remarks
   * HTML Attribute: value
   */
  value: string;
  /**
   * The default checked state; the checked state is reset to it when the
   * form is reset.
   *
   * @remarks
   * HTML Attribute: checked
   */
  defaultChecked: boolean;
  /**
   * The checked state of the control.
   */
  checked: boolean;
  /**
   * Called when the parent form is reset.
   */
  formResetCallback(): void;
  /**
   * Whether the checked state follows the default checked state, as long as
   * it has not been changed.
   */
  protected shouldFollowDefaultChecked(): boolean;
}

/**
 * Mixin for the form-associated custom elements with a checked state
 * (checkbox, radio, switch).
 *
 * It handles the checked state and its relation with the `checked` attribute
 * (the default checked state), the value submitted with the form, the
 * `required` validation and the form reset.
 *
 * A custom `change` event is emitted when the checked state changes, once the
 * element has been rendered.
 *
 * The elements are responsible for the ARIA attributes and the user
 * interactions.
 *
 * @param superClass - The class to extend
 * @returns The extended class
 *
 * @public
 */
export const CheckableFormAssociated = <T extends Constructor<LitElement>>(
  superClass: T
) => {
  class CheckableFormAssociatedElementImpl extends FormAssociated(superClass) {
    @property({ attribute: 'readonly', type: Boolean, reflect: true })
    readOnly = false;

    @property({ type: Boolean, reflect: true })
    required = false;

    /**
     * Default to "on" to reach parity with input[type="checkbox"].
     */
    @property()
    value = 'on';

    @property({ attribute: 'checked', type: Boolean, reflect: true })
    defaultChecked = false;

    @property({ attribute: false })
    get checked(): boolean {
      return this._checked;
    }
    set checked(next: boolean) {
      this._dirtyChecked = true;
      this._setChecked(!!next);
    }

    private _checked = false;

    private _dirtyChecked = false;

    /**
     * Native checkbox used to compute the validity state and message.
     */
    private _validationProxy = Object.assign(document.createElement('input'), {
      type: 'checkbox'
    });

    formResetCallback(): void {
      this._setChecked(this.defaultChecked);
      this._dirtyChecked = false;
    }

    protected shouldFollowDefaultChecked(): boolean {
      return true;
    }

    protected willUpdate(changedProperties: PropertyValues<this>): void {
      super.willUpdate(changedProperties);
      // Follow the default checked state as long as the checked state has not
      // been changed.
      if (
        changedProperties.has('defaultChecked') &&
        !this._dirtyChecked &&
        this.shouldFollowDefaultChecked()
      ) {
        this._setChecked(this.defaultChecked);
      }
    }

    protected updated(changedProperties: PropertyValues<this>): void {
      super.updated(changedProperties);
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
      this.elementInternals.setValidity(
        proxy.validity,
        proxy.validationMessage
      );
    }
  }

  return CheckableFormAssociatedElementImpl as unknown as Constructor<CheckableFormAssociatedElement> &
    T;
};
