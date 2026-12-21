// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { iconStyles as styles } from './icon.styles.js';

/**
 * Icon definition
 */
export interface IconDefinition {
  /**
   * Icon unique name
   */
  name: string;
  /**
   * Icon SVG as string
   */
  svgStr: string;
}

/**
 * Icon component
 *
 * Icon must first be registered: `Icon.register({ name, svgStr });`
 *
 * Then you can use it with `<jp-icon name="{name}"></jp-icon>` .
 *
 * To style your icon, you should set `fill` and/or `stroke` attributes to `currentColor`.
 * Then the icon will be colored with the active text color.
 *
 * @tagname jp-icon
 */
export class Icon extends LitElement {
  static styles = styles;

  private static iconsMap = new Map<string, string>();
  private static _defaultIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16">
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
      fill="currentColor"
    />
  </svg>`;

  /**
   * The connected icons, updated when an icon is (re)defined.
   */
  private static _instances = new Set<Icon>();

  /**
   * Register a new icon.
   *
   * @param options Icon definition
   */
  static register(options: IconDefinition): void {
    if (Icon.iconsMap.has(options.name)) {
      console.warn(
        `Redefining previously loaded icon svgStr. name: ${
          options.name
        }, svgStrOld: ${Icon.iconsMap.get(options.name)}, svgStr: ${
          options.svgStr
        }`
      );
    }
    Icon.iconsMap.set(options.name, options.svgStr);

    // Rerender all existing icons with the same name
    Icon._instances.forEach(icon => {
      if (icon.name === options.name) {
        icon.requestUpdate();
      }
    });
  }

  /**
   * Set the default icon.
   *
   * @param svgStr The SVG string to be used as the default icon.
   */
  static setDefaultIcon(svgStr: string): void {
    Icon._defaultIcon = svgStr;

    // Rerender all existing icons displaying the default icon
    Icon._instances.forEach(icon => {
      if (!Icon.iconsMap.has(icon.name)) {
        icon.requestUpdate();
      }
    });
  }

  /**
   * Default icon
   *
   * This icon will be displayed if the {@link name} does not match any known
   * icon names.
   */
  static defaultIcon(): string {
    return Icon._defaultIcon;
  }

  /**
   * Name of the icon to display.
   *
   * @public
   * @remarks
   * HTML Attribute: name
   */
  @property({ reflect: true })
  name: string;

  connectedCallback(): void {
    super.connectedCallback();
    Icon._instances.add(this);
    if (this.hasUpdated) {
      // The SVG may have changed while the icon was detached.
      this.requestUpdate();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    Icon._instances.delete(this);
  }

  protected render(): unknown {
    return unsafeHTML(this.getSvg());
  }

  /**
   * Get the icon SVG
   */
  protected getSvg(): string {
    return Icon.iconsMap.get(this.name) ?? Icon.defaultIcon();
  }
}

// The element is defined when the module is loaded, as with FAST
// (`@customElement`). Contrary to the other components, it is not registered
// with a design system.
if (!customElements.get('jp-icon')) {
  customElements.define('jp-icon', Icon);
}

export { styles as iconStyles };
