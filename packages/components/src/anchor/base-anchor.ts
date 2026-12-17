// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, TemplateResult } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { delegateAria, DelegatesAria } from '../utilities/lit/index.js';

/**
 * Base class of the link components (anchor and breadcrumb item).
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element }.
 *
 * The subclasses can render the link with {@link BaseAnchor.renderAnchor}, and
 * the start and end slots with {@link BaseAnchor.renderStart} and
 * {@link BaseAnchor.renderEnd}. By default, only the link is rendered.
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
 */
export class BaseAnchor extends DelegatesAria(LitElement) {
  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true
  };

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
   * The nodes assigned to the default slot of the link.
   *
   * @public
   */
  @state()
  defaultSlottedContent: Node[] = [];

  /**
   * The inner anchor element, `null` if it is not rendered.
   *
   * @public
   */
  @query('.control')
  control: HTMLAnchorElement | null;

  @state()
  private _hasStart = false;

  @state()
  private _hasEnd = false;

  protected render(): unknown {
    return this.renderAnchor();
  }

  /**
   * Render the link, wrapping the start slot, the default slot and the end
   * slot.
   *
   * @param classes - Additional classes of the link element
   */
  protected renderAnchor(classes = ''): TemplateResult {
    return html`<a
      class="control ${classes}"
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
      ${this.renderStart()}
      <span class="content" part="content"
        ><slot @slotchange=${this._handleDefaultSlotChange}></slot
      ></span>
      ${this.renderEnd()}
    </a>`;
  }

  /**
   * Render the start slot; its wrapper has the `start` class only if the slot
   * has content.
   */
  protected renderStart(): TemplateResult {
    return html`<span
      part="start"
      class=${ifDefined(this._hasStart ? 'start' : undefined)}
      ><slot name="start" @slotchange=${this._handleStartChange}></slot
    ></span>`;
  }

  /**
   * Render the end slot; its wrapper has the `end` class only if the slot has
   * content.
   */
  protected renderEnd(): TemplateResult {
    return html`<span
      part="end"
      class=${ifDefined(this._hasEnd ? 'end' : undefined)}
      ><slot name="end" @slotchange=${this._handleEndChange}></slot
    ></span>`;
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
}
