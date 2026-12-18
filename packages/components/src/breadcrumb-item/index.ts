// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { BaseAnchor } from '../anchor/base-anchor.js';
import { breadcrumbItemStyles as styles } from './breadcrumb-item.styles.js';
import {
  DefinitionContent,
  getDefinitionOptions,
  litRegistry
} from '../utilities/lit/index.js';

/**
 * Breadcrumb item definition options
 *
 * @public
 */
export interface BreadcrumbItemOptions {
  /**
   * The separator displayed after the item (except for the last one)
   */
  separator: DefinitionContent;
}

/**
 * Breadcrumb item class
 *
 * When `href` is set, the content is rendered in a link (as the anchor);
 * otherwise it is rendered as is.
 *
 * @slot start - Content which can be provided before the item content
 * @slot end - Content which can be provided after the item content
 * @slot separator - Custom separator, the `separator` definition option
 * (`/` by default)
 * @slot - The default slot for the item content
 * @csspart listitem - The wrapping container for the item
 * @csspart control - The link element (only if `href` is set)
 * @csspart content - The element wrapping the item content (only if `href` is set)
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 * @csspart separator - The element wrapping the separator
 *
 * @public
 * @tagname jp-breadcrumb-item
 */
class JupyterBreadcrumbItem extends BaseAnchor {
  static styles = styles;

  /**
   * The default definition options.
   *
   * @internal
   */
  static definitionOptions: BreadcrumbItemOptions = {
    separator: '/'
  };

  /**
   * Whether the separator is displayed.
   *
   * It is set by the parent breadcrumb (hidden for the last item).
   *
   * @internal
   */
  @property({ attribute: false })
  showSeparator = true;

  /**
   * See {@link https://www.w3.org/TR/wai-aria-1.1/#aria-current} for more information.
   *
   * Contrary to the other ARIA properties, it is not reflected on the host: it
   * is set by the parent breadcrumb on the last item, and an `aria-current` on
   * the host would expose it in the accessibility tree, between the list and
   * its list item. It is only forwarded to the inner link.
   *
   * @public
   * @remarks
   * HTML Attribute: aria-current
   */
  @property({ attribute: 'aria-current' })
  ariaCurrent: string | null;

  protected render(): unknown {
    const { separator } = getDefinitionOptions<BreadcrumbItemOptions>(this);
    return html`<div role="listitem" class="listitem" part="listitem">
      ${this.href
        ? this.renderAnchor()
        : html`${this.renderStart()}<slot></slot>${this.renderEnd()}`}
      ${this.showSeparator
        ? html`<span class="separator" part="separator" aria-hidden="true"
            ><slot name="separator">${separator}</slot></span
          >`
        : nothing}
    </div>`;
  }
}

/**
 * A function that returns a {@link BreadcrumbItem} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-breadcrumb-item>`
 *
 * The separator can be customized with the {@link BreadcrumbItemOptions},
 * e.g. `jpBreadcrumbItem({ separator: '>' })`.
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/delegatesFocus | delegatesFocus}
 */
export const jpBreadcrumbItem = litRegistry<BreadcrumbItemOptions>(
  'breadcrumb-item',
  JupyterBreadcrumbItem
);

export {
  JupyterBreadcrumbItem as BreadcrumbItem,
  styles as breadcrumbItemStyles
};
