// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement } from 'lit';
import { BreadcrumbItem } from '../breadcrumb-item/index.js';
import { breadcrumbStyles as styles } from './breadcrumb.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Breadcrumb class
 *
 * The separator of the last item is hidden, and the last item is marked as the
 * current page (`aria-current="page"`).
 *
 * @slot - The default slot for the breadcrumb items
 * @csspart list - The element wrapping the slotted items
 *
 * @public
 * @tagname jp-breadcrumb
 */
class JupyterBreadcrumb extends LitElement {
  static styles = styles;

  /**
   * The elements assigned to the default slot.
   *
   * @internal
   */
  slottedBreadcrumbItems: HTMLElement[] = [];

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'navigation');
  }

  protected render(): unknown {
    return html`<div role="list" class="list" part="list">
      <slot @slotchange=${this._handleSlotChange}></slot>
    </div>`;
  }

  private _handleSlotChange(event: Event): void {
    this.slottedBreadcrumbItems = (event.target as HTMLSlotElement)
      .assignedElements()
      .filter((e): e is HTMLElement => e instanceof HTMLElement);

    const lastNode =
      this.slottedBreadcrumbItems[this.slottedBreadcrumbItems.length - 1];
    this.slottedBreadcrumbItems.forEach(item => {
      const itemIsLastNode = item === lastNode;
      if (item instanceof BreadcrumbItem) {
        item.separator = !itemIsLastNode;
      }
      this._setAriaCurrent(item, itemIsLastNode);
    });
  }

  /**
   * Set `aria-current` on the link of the last item.
   *
   * If the item contains a link in its light DOM, the attribute is set on it.
   * Otherwise, it is set on a breadcrumb item with an `href`, which forwards it
   * to its inner link.
   */
  private _setAriaCurrent(item: HTMLElement, isLastNode: boolean): void {
    const target =
      item.querySelector('a[href]') ??
      (item instanceof BreadcrumbItem && item.hasAttribute('href')
        ? item
        : null);
    if (target) {
      if (isLastNode) {
        target.setAttribute('aria-current', 'page');
      } else {
        target.removeAttribute('aria-current');
      }
    }
  }
}

/**
 * A function that returns a {@link Breadcrumb} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-breadcrumb>`
 */
export const jpBreadcrumb = litRegistry('breadcrumb', JupyterBreadcrumb);

export { JupyterBreadcrumb as Breadcrumb, styles as breadcrumbStyles };
