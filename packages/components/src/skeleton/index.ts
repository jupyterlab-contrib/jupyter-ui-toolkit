// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { skeletonStyles as styles } from './skeleton.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Skeleton shapes
 * @public
 */
export type SkeletonShape = 'rect' | 'circle';

/**
 * Skeleton class
 *
 * @slot - The default slot
 *
 * @public
 * @tagname jp-skeleton
 */
class JupyterSkeleton extends LitElement {
  static styles = styles;

  /**
   * Indicates the Skeleton should have a filled style.
   *
   * @public
   * @remarks
   * HTML Attribute: fill
   */
  @property({ reflect: true })
  fill?: string;

  /**
   * Indicates what the shape of the Skeleton should be.
   *
   * @public
   * @remarks
   * HTML Attribute: shape
   */
  @property({ reflect: true })
  shape: SkeletonShape = 'rect';

  /**
   * Indicates that the component can accept a pattern URL.
   *
   * @public
   * @remarks
   * HTML Attribute: pattern
   */
  @property({ reflect: true })
  pattern?: string;

  /**
   * Indicates that the component has an activated shimmer effect
   *
   * @public
   * @remarks
   * HTML Attribute: shimmer
   */
  @property({ type: Boolean, reflect: true })
  shimmer: boolean;

  protected render(): unknown {
    return html`${this.shimmer
        ? html`<span class="shimmer"></span>`
        : nothing}<object
        type="image/svg+xml"
        data=${ifDefined(this.pattern ?? undefined)}
        role="presentation"
      >
        <img class="pattern" src=${ifDefined(this.pattern ?? undefined)} />
      </object>
      <slot></slot>`;
  }
}

/**
 * A function that returns a {@link Skeleton} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-skeleton>`
 */
export const jpSkeleton = litRegistry('skeleton', JupyterSkeleton);

export { JupyterSkeleton as Skeleton, styles as skeletonStyles };
