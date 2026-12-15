// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { property } from 'lit/decorators.js';
import { textFieldStyles as styles } from './text-field.styles.js';
import { BaseTextField } from './base-text-field.js';
import { litRegistry } from '../utilities/lit/index.js';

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
class JupyterTextField extends BaseTextField {
  static styles = styles;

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
   * Allows setting a type or mode of text.
   *
   * @public
   * @remarks
   * HTML Attribute: type
   */
  @property({ reflect: true })
  type: TextFieldType = 'text';

  /**
   * Selects all the text in the text field.
   *
   * @public
   */
  select(): void {
    this.control?.select();
    // The select event does not cross the shadow DOM boundary.
    this.emit('select');
  }

  protected renderControl(): unknown {
    return this.renderInput(this.type);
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
