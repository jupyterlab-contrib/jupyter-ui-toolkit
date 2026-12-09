// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import {
  Directive,
  directive,
  ElementPart,
  PartInfo,
  PartType
} from 'lit/directive.js';
import type { Constructor } from './form-associated.js';

/**
 * Public interface of the {@link DelegatesAria} mixin.
 *
 * Global ARIA states and properties, see
 * {@link https://www.w3.org/TR/wai-aria-1.1/#global_states}.
 *
 * @public
 */
export declare class DelegatesAriaElement {
  /** HTML Attribute: aria-atomic */
  ariaAtomic: string | null;
  /** HTML Attribute: aria-busy */
  ariaBusy: string | null;
  /** HTML Attribute: aria-controls */
  ariaControls: string | null;
  /** HTML Attribute: aria-current */
  ariaCurrent: string | null;
  /** HTML Attribute: aria-describedby */
  ariaDescribedby: string | null;
  /** HTML Attribute: aria-details */
  ariaDetails: string | null;
  /** HTML Attribute: aria-disabled */
  ariaDisabled: string | null;
  /** HTML Attribute: aria-errormessage */
  ariaErrormessage: string | null;
  /** HTML Attribute: aria-flowto */
  ariaFlowto: string | null;
  /** HTML Attribute: aria-haspopup */
  ariaHaspopup: string | null;
  /** HTML Attribute: aria-hidden */
  ariaHidden: string | null;
  /** HTML Attribute: aria-invalid */
  ariaInvalid: string | null;
  /** HTML Attribute: aria-keyshortcuts */
  ariaKeyshortcuts: string | null;
  /** HTML Attribute: aria-label */
  ariaLabel: string | null;
  /** HTML Attribute: aria-labelledby */
  ariaLabelledby: string | null;
  /** HTML Attribute: aria-live */
  ariaLive: string | null;
  /** HTML Attribute: aria-owns */
  ariaOwns: string | null;
  /** HTML Attribute: aria-relevant */
  ariaRelevant: string | null;
  /** HTML Attribute: aria-roledescription */
  ariaRoledescription: string | null;
}

/**
 * Mixin declaring the global ARIA states and properties, to be forwarded to an
 * element of the shadow DOM with the {@link delegateAria} directive.
 *
 * The element receiving the focus (e.g. the native `<button>` of `jp-button`)
 * is in the shadow DOM; the ARIA attributes set on the host need to be copied
 * on it to be taken into account by the assistive technologies.
 *
 * Elements can declare additional ARIA properties (e.g. `aria-pressed` for the
 * button); any property whose attribute starts with `aria-` is forwarded.
 *
 * @param superClass - The class to extend
 * @returns The extended class
 *
 * @public
 */
export const DelegatesAria = <T extends Constructor<LitElement>>(
  superClass: T
) => {
  class DelegatesAriaElementImpl extends superClass {
    @property({ attribute: 'aria-atomic', reflect: true })
    ariaAtomic: string | null;
    @property({ attribute: 'aria-busy', reflect: true })
    ariaBusy: string | null;
    @property({ attribute: 'aria-controls', reflect: true })
    ariaControls: string | null;
    @property({ attribute: 'aria-current', reflect: true })
    ariaCurrent: string | null;
    @property({ attribute: 'aria-describedby', reflect: true })
    ariaDescribedby: string | null;
    @property({ attribute: 'aria-details', reflect: true })
    ariaDetails: string | null;
    @property({ attribute: 'aria-disabled', reflect: true })
    ariaDisabled: string | null;
    @property({ attribute: 'aria-errormessage', reflect: true })
    ariaErrormessage: string | null;
    @property({ attribute: 'aria-flowto', reflect: true })
    ariaFlowto: string | null;
    @property({ attribute: 'aria-haspopup', reflect: true })
    ariaHaspopup: string | null;
    @property({ attribute: 'aria-hidden', reflect: true })
    ariaHidden: string | null;
    @property({ attribute: 'aria-invalid', reflect: true })
    ariaInvalid: string | null;
    @property({ attribute: 'aria-keyshortcuts', reflect: true })
    ariaKeyshortcuts: string | null;
    @property({ attribute: 'aria-label', reflect: true })
    ariaLabel: string | null;
    @property({ attribute: 'aria-labelledby', reflect: true })
    ariaLabelledby: string | null;
    @property({ attribute: 'aria-live', reflect: true })
    ariaLive: string | null;
    @property({ attribute: 'aria-owns', reflect: true })
    ariaOwns: string | null;
    @property({ attribute: 'aria-relevant', reflect: true })
    ariaRelevant: string | null;
    @property({ attribute: 'aria-roledescription', reflect: true })
    ariaRoledescription: string | null;
  }

  return DelegatesAriaElementImpl as unknown as Constructor<DelegatesAriaElement> &
    T;
};

/**
 * Directive copying the ARIA attributes of a host element on the element it is
 * bound to.
 *
 * All the reactive properties of the host whose attribute starts with `aria-`
 * are forwarded; the attribute is removed when the property is `null` or
 * `undefined`.
 */
class DelegateAriaDirective extends Directive {
  constructor(partInfo: PartInfo) {
    super(partInfo);
    if (partInfo.type !== PartType.ELEMENT) {
      throw new Error('`delegateAria` must be used as an element directive.');
    }
  }

  render(host: LitElement): typeof nothing {
    return nothing;
  }

  update(part: ElementPart, [host]: [LitElement]): typeof nothing {
    const properties = (host.constructor as typeof LitElement)
      .elementProperties;
    for (const [name, options] of properties) {
      const attribute = options.attribute;
      if (typeof attribute === 'string' && attribute.startsWith('aria-')) {
        const value = (host as any)[name];
        if (value === null || value === undefined) {
          part.element.removeAttribute(attribute);
        } else {
          part.element.setAttribute(attribute, String(value));
        }
      }
    }
    return nothing;
  }
}

/**
 * Forward the ARIA attributes of the host to the element.
 *
 * @example
 * ```ts
 * render() {
 *   return html`<button ${delegateAria(this)}><slot></slot></button>`;
 * }
 * ```
 *
 * @public
 */
export const delegateAria = directive(DelegateAriaDirective);
