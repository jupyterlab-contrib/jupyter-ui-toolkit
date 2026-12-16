// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { avatarStyles as styles } from './avatar.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Jupyter Avatar Class
 *
 * @slot media - Used for media such as an image
 * @slot - The default slot for avatar text, commonly a name or initials
 * @slot badge - Used to provide a badge, such as a status badge
 * @csspart backplate - The wrapping container for the avatar
 * @csspart link - The avatar link
 * @csspart media - The media slot
 * @csspart content - The default slot
 * @csspart badge - The badge slot
 *
 * @public
 * @tagname jp-avatar
 */
class JupyterAvatar extends LitElement {
  static styles = styles;

  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

  /**
   * Name of the background color; the color is read from the CSS
   * variable `--avatar-fill-<fill>`.
   *
   * @public
   * @remarks
   * HTML Attribute: fill
   */
  @property({ reflect: true })
  fill?: string;

  /**
   * Name of the text color; the color is read from the CSS
   * variable `--avatar-color-<color>`.
   *
   * @public
   * @remarks
   * HTML Attribute: color
   */
  @property({ reflect: true })
  color?: string;

  /**
   * Indicates the Avatar should have url link
   *
   * @public
   * @remarks
   * HTML Attribute: link
   */
  @property({ reflect: true })
  link?: string;

  /**
   * Indicates the Avatar shape should be. By default it will be set to "circle".
   *
   * @public
   * @remarks
   * HTML Attribute: shape
   */
  @property({ reflect: true })
  shape: 'circle' | 'square' = 'circle';

  /**
   * Indicates the Avatar should have an image source
   *
   * @public
   * @remarks
   * HTML Attribute: src
   */
  @property({ attribute: 'src', reflect: true })
  imgSrc?: string;

  /**
   * Indicates the Avatar should have alt text
   *
   * @public
   * @remarks
   * HTML Attribute: alt
   */
  @property({ reflect: true })
  alt?: string;

  protected render(): unknown {
    const backplateStyle = this.fill
      ? `background-color: var(--avatar-fill-${this.fill});`
      : undefined;
    const linkStyle = this.color
      ? `color: var(--avatar-color-${this.color});`
      : undefined;
    return html`<div
        class="backplate ${this.shape}"
        part="backplate"
        style=${ifDefined(backplateStyle)}
      >
        <a
          class="link"
          part="link"
          href=${ifDefined(this.link || undefined)}
          style=${ifDefined(linkStyle)}
        >
          <slot name="media" part="media">${this.renderImage()}</slot>
          <slot class="content" part="content"></slot>
        </a>
      </div>
      <slot name="badge" part="badge"></slot>`;
  }

  /**
   * Render the default content of the media slot.
   */
  protected renderImage(): unknown {
    if (!this.imgSrc) {
      return nothing;
    }
    return html`<img
      src=${this.imgSrc}
      alt=${ifDefined(this.alt ?? undefined)}
      class="media"
      part="media"
    />`;
  }
}

/**
 * A function that returns a {@link Avatar} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-avatar>`
 */
export const jpAvatar = litRegistry('avatar', JupyterAvatar);

export { JupyterAvatar as Avatar, styles as avatarStyles };
