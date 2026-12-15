// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html } from 'lit';
import { property } from 'lit/decorators.js';
import { searchStyles as styles } from './search.styles.js';
import { BaseTextField } from '../text-field/base-text-field.js';
import { closeIcon } from '../utilities/icons/index.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Search appearances
 * @public
 */
export type SearchAppearance = 'filled' | 'outline';

/**
 * Search field class
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/search | <input type="search" /> element }.
 *
 * @slot start - Content which can be provided before the search input
 * @slot end - Content which can be provided after the search clear button
 * @slot - The default slot for the label
 * @slot close-button - The clear button
 * @slot close-glyph - The clear glyph
 * @csspart label - The label
 * @csspart root - The element wrapping the control, including start and end slots
 * @csspart input-wrapper - The element wrapping the input and the clear button
 * @csspart control - The element representing the input
 * @csspart clear-button - The button to clear the input
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 * @fires input - Fires an 'input' event when the value has changed
 * @fires change - Fires a custom 'change' event when the value has been committed or cleared
 *
 * @public
 * @tagname jp-search
 */
class JupyterSearch extends BaseTextField {
  static styles = styles;

  /**
   * The appearance of the element.
   *
   * @public
   * @remarks
   * HTML Attribute: appearance
   */
  @property({ reflect: true })
  appearance: SearchAppearance = 'outline';

  /**
   * Handles the clear button click: empty the value, focus the input and
   * emit a `change` event.
   *
   * @public
   */
  handleClearInput(): void {
    this.value = '';
    this.control.focus();
    this.handleChange();
  }

  protected renderControl(): unknown {
    return html`<div class="input-wrapper" part="input-wrapper">
      ${this.renderInput('search')}
      <slot name="close-button">
        <button
          class=${this.value
            ? 'clear-button'
            : 'clear-button clear-button__hidden'}
          part="clear-button"
          tabindex="-1"
          @click=${this.handleClearInput}
        >
          <slot name="close-glyph">${closeIcon}</slot>
        </button>
      </slot>
    </div>`;
  }
}

/**
 * A function that returns a {@link Search} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-search>`
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/delegatesFocus | delegatesFocus}
 */
export const jpSearch = litRegistry('search', JupyterSearch);

export { JupyterSearch as Search, styles as searchStyles };
