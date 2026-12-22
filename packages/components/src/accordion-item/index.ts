// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { accordionItemStyles as styles } from './accordion-item.styles.js';
import {
  DefinitionContent,
  getDefinitionOptions,
  litRegistry,
  optionalNumberConverter
} from '../utilities/lit/index.js';

/**
 * Accordion item definition options
 *
 * @public
 */
export interface AccordionItemOptions {
  /**
   * The icon displayed when the item is collapsed
   */
  collapsedIcon: DefinitionContent;
  /**
   * The icon displayed when the item is expanded
   */
  expandedIcon: DefinitionContent;
}

const chevronPath =
  'M5.00001 12.3263C5.00124 12.5147 5.05566 12.699 5.15699 12.8578C5.25831 13.0167 5.40243 13.1437 5.57273 13.2242C5.74304 13.3047 5.9326 13.3354 6.11959 13.3128C6.30659 13.2902 6.4834 13.2152 6.62967 13.0965L10.8988 8.83532C11.0739 8.69473 11.2153 8.51658 11.3124 8.31402C11.4096 8.11146 11.46 7.88966 11.46 7.66499C11.46 7.44033 11.4096 7.21853 11.3124 7.01597C11.2153 6.81341 11.0739 6.63526 10.8988 6.49467L6.62967 2.22347C6.48274 2.10422 6.30501 2.02912 6.11712 2.00691C5.92923 1.9847 5.73889 2.01628 5.56823 2.09799C5.39757 2.17969 5.25358 2.30817 5.153 2.46849C5.05241 2.62882 4.99936 2.8144 5.00001 3.00369V12.3263Z';

/**
 * Accordion item class
 *
 * An individual item of an {@link Accordion}.
 *
 * @slot start - Content which can be provided between the heading and the icon
 * @slot end - Content which can be provided between the start slot and icon
 * @slot heading - Content which serves as the accordion item heading and text of the expand button
 * @slot - The default slot for accordion item content
 * @slot expanded-icon - The expanded icon
 * @slot collapsed-icon - The collapsed icon
 * @fires change - Fires a custom 'change' event when the button is invoked
 * @csspart heading - Wraps the button
 * @csspart button - The button which serves to invoke the item
 * @csspart heading-content - Wraps the slot for the heading content within the button
 * @csspart icon - The icon container
 * @csspart expanded-icon - The expanded icon slot
 * @csspart collapsed-icon - The collapsed icon
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 * @csspart region - The wrapper for the accordion item content
 *
 * @public
 * @tagname jp-accordion-item
 */
class JupyterAccordionItem extends LitElement {
  static styles = styles;

  /**
   * The default definition options.
   *
   * @internal
   */
  static definitionOptions: AccordionItemOptions = {
    collapsedIcon: html`<svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill-rule="evenodd" clip-rule="evenodd" d=${chevronPath} />
    </svg>`,
    expandedIcon: html`<svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        transform="rotate(90,8,8)"
        d=${chevronPath}
      />
    </svg>`
  };

  /**
   * Configures the {@link https://www.w3.org/TR/wai-aria-1.1/#aria-level | level} of the
   * heading element.
   *
   * @defaultValue 2
   * @public
   * @remarks
   * HTML attribute: heading-level
   */
  @property({ attribute: 'heading-level', converter: optionalNumberConverter })
  headinglevel: 1 | 2 | 3 | 4 | 5 | 6 = 2;

  /**
   * Expands or collapses the item.
   *
   * @public
   * @remarks
   * HTML attribute: expanded
   */
  @property({ type: Boolean, reflect: true })
  expanded = false;

  /**
   * The item identifier, used to link the button and the region.
   *
   * @public
   * @remarks
   * HTML attribute: id
   */
  @property({ reflect: true })
  id: string;

  /**
   * The button expanding or collapsing the item.
   *
   * @internal
   */
  @query('button')
  expandbutton!: HTMLButtonElement;

  @state()
  private _hasStart = false;

  @state()
  private _hasEnd = false;

  protected render(): unknown {
    const { collapsedIcon, expandedIcon } =
      getDefinitionOptions<AccordionItemOptions>(this);
    const id = this.id ?? '';
    return html`<div
        class="heading"
        part="heading"
        role="heading"
        aria-level=${ifDefined(this.headinglevel ?? undefined)}
      >
        <button
          class="button"
          part="button"
          aria-expanded=${this.expanded}
          aria-controls="${id}-panel"
          id=${id}
          @click=${this._handleClick}
        >
          <span class="heading-content" part="heading-content">
            <slot name="heading"></slot>
          </span>
        </button>
        <span
          part="start"
          class=${ifDefined(this._hasStart ? 'start' : undefined)}
          ><slot name="start" @slotchange=${this._handleStartChange}></slot
        ></span>
        <span part="end" class=${ifDefined(this._hasEnd ? 'end' : undefined)}
          ><slot name="end" @slotchange=${this._handleEndChange}></slot
        ></span>
        <span class="icon" part="icon" aria-hidden="true">
          <slot name="expanded-icon" part="expanded-icon">${expandedIcon}</slot>
          <slot name="collapsed-icon" part="collapsed-icon"
            >${collapsedIcon}</slot
          >
        </span>
      </div>
      <div
        class="region"
        part="region"
        id="${id}-panel"
        role="region"
        aria-labelledby=${id}
      >
        <slot></slot>
      </div>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('expanded')) {
      // Keep the class on the host, as the FAST component did.
      this.classList.toggle('expanded', this.expanded);
    }
  }

  private _handleClick(): void {
    this.expanded = !this.expanded;
    this.dispatchEvent(
      new CustomEvent('change', {
        bubbles: true,
        composed: true,
        cancelable: true
      })
    );
  }

  private _handleStartChange(event: Event): void {
    this._hasStart =
      (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleEndChange(event: Event): void {
    this._hasEnd = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }
}

/**
 * A function that returns a {@link AccordionItem} registration for configuring the component with a DesignSystem.
 *
 * The icons can be customized with the {@link AccordionItemOptions}, e.g.
 *
 * ```ts
 * jpAccordionItem({
 *   collapsedIcon: '+',
 *   expandedIcon: '−'
 * });
 * ```
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-accordion-item>`
 */
export const jpAccordionItem = litRegistry<AccordionItemOptions>(
  'accordion-item',
  JupyterAccordionItem
);

export { JupyterAccordionItem as AccordionItem, styles as accordionItemStyles };
