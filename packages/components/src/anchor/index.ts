// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import type { ButtonAppearance } from '../button/index.js';
import { anchorStyles as styles } from './anchor.styles.js';
import {
  delegateAria,
  DelegatesAria,
  litRegistry
} from '../utilities/lit/index.js';

/**
 * Types of anchor appearance.
 * @public
 */
export type AnchorAppearance = ButtonAppearance | 'hypertext';

/**
 * Anchor class
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element }.
 *
 * @slot start - Content which can be provided before the anchor content
 * @slot end - Content which can be provided after the anchor content
 * @slot - The default slot for anchor content
 * @csspart control - The anchor element
 * @csspart content - The element wrapping anchor content
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 *
 * @public
 * @tagname jp-anchor
 */
class JupyterAnchor extends DelegatesAria(LitElement) {
  static styles = styles;

  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

  /**
   * The appearance the anchor should have.
   *
   * @public
   * @remarks
   * HTML Attribute: appearance
   */
  @property({ reflect: true })
  appearance: AnchorAppearance = 'neutral';

  /**
   * Prompts the user to save the linked URL. See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: download
   */
  @property({ reflect: true })
  download?: string;

  /**
   * The URL the hyperlink references. See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: href
   */
  @property({ reflect: true })
  href?: string;

  /**
   * Hints at the language of the referenced resource. See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: hreflang
   */
  @property({ reflect: true })
  hreflang?: string;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: ping
   */
  @property({ reflect: true })
  ping?: string;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: referrerpolicy
   */
  @property({ reflect: true })
  referrerpolicy?: string;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: rel
   */
  @property({ reflect: true })
  rel?: string;

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: target
   */
  @property({ reflect: true })
  target?: '_self' | '_blank' | '_parent' | '_top';

  /**
   * See {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element } for more information.
   *
   * @public
   * @remarks
   * HTML Attribute: type
   */
  @property({ reflect: true })
  type?: string;

  /**
   * See {@link https://www.w3.org/WAI/PF/aria/roles#link} for more information
   *
   * @public
   * @remarks
   * HTML Attribute: aria-expanded
   */
  @property({ attribute: 'aria-expanded', reflect: true })
  ariaExpanded: string | null;

  /**
   * The nodes assigned to the default slot.
   *
   * @public
   */
  @state()
  defaultSlottedContent: Node[] = [];

  /**
   * The inner anchor element.
   *
   * @public
   */
  @query('.control')
  control: HTMLAnchorElement;

  @state()
  private _hasStart = false;

  @state()
  private _hasEnd = false;

  @state()
  private _iconOnly = false;

  protected render(): unknown {
    return html`<a
      class="control ${this._iconOnly ? 'icon-only' : ''}"
      part="control"
      download=${ifDefined(this.download ?? undefined)}
      href=${ifDefined(this.href ?? undefined)}
      hreflang=${ifDefined(this.hreflang ?? undefined)}
      ping=${ifDefined(this.ping ?? undefined)}
      referrerpolicy=${ifDefined(this.referrerpolicy ?? undefined)}
      rel=${ifDefined(this.rel ?? undefined)}
      target=${ifDefined(this.target ?? undefined)}
      type=${ifDefined(this.type ?? undefined)}
      ${delegateAria(this)}
    >
      <span
        part="start"
        class=${ifDefined(this._hasStart ? 'start' : undefined)}
        ><slot name="start" @slotchange=${this._handleStartChange}></slot
      ></span>
      <span class="content" part="content"
        ><slot @slotchange=${this._handleDefaultSlotChange}></slot
      ></span>
      <span part="end" class=${ifDefined(this._hasEnd ? 'end' : undefined)}
        ><slot name="end" @slotchange=${this._handleEndChange}></slot
      ></span>
    </a>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('defaultSlottedContent')) {
      this._iconOnly = this._isIconOnly();
    }
  }

  private _handleStartChange(event: Event): void {
    this._hasStart =
      (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleEndChange(event: Event): void {
    this._hasEnd = (event.target as HTMLSlotElement).assignedNodes().length > 0;
  }

  private _handleDefaultSlotChange(event: Event): void {
    this.defaultSlottedContent = (
      event.target as HTMLSlotElement
    ).assignedNodes();
  }

  /**
   * Whether the default slot only contains an SVG element.
   */
  private _isIconOnly(): boolean {
    const slottedElements = this.defaultSlottedContent.filter(
      x => x.nodeType === Node.ELEMENT_NODE
    );
    return (
      slottedElements.length === 1 && slottedElements[0] instanceof SVGElement
    );
  }
}

/**
 * A function that returns a {@link Anchor} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-anchor>`
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/delegatesFocus | delegatesFocus}
 */
export const jpAnchor = litRegistry('anchor', JupyterAnchor);

export { JupyterAnchor as Anchor, styles as anchorStyles };
