// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, query } from 'lit/decorators.js';
import { disclosureStyles as styles } from './disclosure.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Types of disclosure appearance.
 * @public
 */
export type DisclosureAppearance = 'accent' | 'lightweight';

/**
 * Disclosure class
 *
 * Based largely on the {@link https://w3c.github.io/aria-practices/#disclosure | disclosure element }.
 *
 * @slot start - Content which can be provided before the summary content
 * @slot end - Content which can be provided after the summary content
 * @slot title - The summary content
 * @slot - The default slot for the disclosure content
 * @fires toggle - Fires a toggle event when the summary is toggled
 *
 * @public
 * @tagname jp-disclosure
 */
class JupyterDisclosure extends LitElement {
  static styles = styles;

  /**
   * The appearance the disclosure should have.
   *
   * @public
   * @remarks
   * HTML Attribute: appearance
   */
  @property({ reflect: true })
  appearance: DisclosureAppearance = 'accent';

  /**
   * Whether the disclosure is expanded.
   *
   * @public
   * @remarks
   * HTML Attribute: expanded
   */
  @property({ type: Boolean, reflect: true })
  expanded = false;

  /**
   * The summary of the disclosure, used if the title slot is empty.
   *
   * @public
   * @remarks
   * HTML Attribute: title
   */
  @property({ reflect: true })
  title = '';

  /**
   * The details element.
   *
   * @internal
   */
  @query('details')
  details!: HTMLDetailsElement;

  /**
   * Disclosure height when collapsed.
   */
  private _height = 0;

  /**
   * Disclosure height when expanded.
   */
  private _totalHeight = 0;

  /**
   * Show extra content.
   *
   * @public
   */
  show(): void {
    this._setOpen(true);
  }

  /**
   * Hide extra content.
   *
   * @public
   */
  hide(): void {
    this._setOpen(false);
  }

  /**
   * Toggle the current (expanded/collapsed) state.
   *
   * @public
   */
  toggle(): void {
    this._setOpen(!(this.hasUpdated ? this.details.open : this.expanded));
  }

  /**
   * The height of the disclosure in its current state.
   *
   * @public
   */
  get disclosureHeight(): number {
    return this.expanded ? this._totalHeight : this._height;
  }

  protected render(): unknown {
    return html`<details class="disclosure" @toggle=${this._handleToggle}>
      <summary
        class="invoker"
        role="button"
        aria-controls="disclosure-content"
        aria-expanded=${this.expanded}
      >
        <slot name="start"></slot>
        <slot name="title">${this.title}</slot>
        <slot name="end"></slot>
      </summary>
      <div id="disclosure-content"><slot></slot></div>
    </details>`;
  }

  protected firstUpdated(changedProperties: PropertyValues<this>): void {
    super.firstUpdated(changedProperties);
    // Measure the heights of both states, used to animate the transition.
    const getCurrentHeight = () => this.details.getBoundingClientRect().height;
    this.show();
    this._totalHeight = getCurrentHeight();
    this.hide();
    this._height = getCurrentHeight();
    this.details.open = this.expanded;
    // Set the initial height, the transition of the first toggle starts from it.
    this.details.style.setProperty('height', `${this.disclosureHeight}px`);
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('appearance')) {
      // Keep the class of the appearance on the host, as the FAST component did.
      const previous = changedProperties.get('appearance');
      if (previous) {
        this.classList.remove(previous);
      }
      if (this.appearance) {
        this.classList.add(this.appearance);
      }
    }
    // The old value is undefined on the first update.
    if (changedProperties.get('expanded') !== undefined) {
      // Set the height to animate the transition.
      this.details.style.setProperty('height', `${this.disclosureHeight}px`);
      if (this.details.open !== this.expanded) {
        this.details.open = this.expanded;
      }
    }
  }

  /**
   * Open or close the details element; before the first render, set the
   * expanded state, applied to the details element in `firstUpdated`.
   */
  private _setOpen(open: boolean): void {
    if (this.hasUpdated) {
      this.details.open = open;
    } else {
      this.expanded = open;
    }
  }

  private _handleToggle(): void {
    if (this.expanded === this.details.open) {
      // The state did not change (e.g. the heights measurement, or the
      // expanded property set programmatically).
      return;
    }
    this.expanded = this.details.open;
    this.dispatchEvent(
      new CustomEvent('toggle', {
        bubbles: true,
        composed: true,
        cancelable: true
      })
    );
  }
}

/**
 * A function that returns a {@link Disclosure} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-disclosure>`
 */
export const jpDisclosure = litRegistry('disclosure', JupyterDisclosure);

export { JupyterDisclosure as Disclosure, styles as disclosureStyles };
