// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { LitElement, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';

/**
 * Converter between a nullable number property and its attribute.
 *
 * Lit version of the FAST `nullableNumberConverter`: a missing attribute or a
 * value that is not a number gives `null`.
 */
const nullableNumberConverter = {
  fromAttribute(value: string | null): number | null {
    if (value === null || value === '') {
      return null;
    }
    const number = Number(value);
    return Number.isNaN(number) ? null : number;
  },
  toAttribute(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : `${value}`;
  }
};

/**
 * Base class of the progress components.
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#progressbar | ARIA progressbar }.
 *
 * @slot indeterminate - The slot for a custom indeterminate indicator
 * @csspart progress - Represents the progress element
 * @csspart determinate - The determinate indicator
 *
 * @public
 */
export class BaseProgress extends LitElement {
  /**
   * The value of the progress; the progress is indeterminate if not a number.
   *
   * @public
   * @remarks
   * HTML Attribute: value
   */
  @property({ converter: nullableNumberConverter, reflect: true })
  value: number | null;

  /**
   * The minimum value (0 by default).
   *
   * @public
   * @remarks
   * HTML Attribute: min
   */
  @property({ converter: nullableNumberConverter, reflect: true })
  min: number | null;

  /**
   * The maximum value (100 by default).
   *
   * @public
   * @remarks
   * HTML Attribute: max
   */
  @property({ converter: nullableNumberConverter, reflect: true })
  max: number | null;

  /**
   * Whether the progress is paused or not.
   *
   * @public
   * @remarks
   * HTML Attribute: paused
   */
  @property({ type: Boolean, reflect: true })
  paused: boolean;

  /**
   * Indicates progress in %
   *
   * @internal
   */
  @state()
  percentComplete = 0;

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'progressbar');
  }

  protected willUpdate(changedProperties: PropertyValues<this>): void {
    super.willUpdate(changedProperties);
    if (
      changedProperties.has('value') ||
      changedProperties.has('min') ||
      changedProperties.has('max')
    ) {
      this.updatePercentComplete();
    }
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('value')) {
      this.setAriaNumber('aria-valuenow', this.value);
    }
    if (changedProperties.has('min')) {
      this.setAriaNumber('aria-valuemin', this.min);
    }
    if (changedProperties.has('max')) {
      this.setAriaNumber('aria-valuemax', this.max);
    }
  }

  /**
   * Whether the progress is determinate (has a numeric value) or not.
   *
   * @internal
   */
  protected get isDeterminate(): boolean {
    return typeof this.value === 'number';
  }

  /**
   * Mirror a numeric property in an ARIA attribute of the host; the
   * attribute is removed if the value is not set.
   */
  private setAriaNumber(
    attribute: string,
    value: number | null | undefined
  ): void {
    if (value === null || value === undefined) {
      this.removeAttribute(attribute);
    } else {
      this.setAttribute(attribute, `${value}`);
    }
  }

  private updatePercentComplete(): void {
    const min = typeof this.min === 'number' ? this.min : 0;
    const max = typeof this.max === 'number' ? this.max : 100;
    const value = typeof this.value === 'number' ? this.value : 0;
    const range = max - min;
    this.percentComplete =
      range === 0 ? 0 : Math.fround(((value - min) / range) * 100);
  }
}
