// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import type { ComplexAttributeConverter } from 'lit';

/**
 * Converter between an optional number property and its attribute.
 *
 * Lit version of the FAST `nullableNumberConverter`, using `undefined`
 * instead of `null`: a missing attribute or a value that is not a number
 * gives `undefined`; an `undefined` or `null` property removes the attribute.
 *
 * Lit's `Number` converter is not used as it converts `''` to `0` and
 * invalid values to `NaN`.
 *
 * @internal
 */
export const optionalNumberConverter: ComplexAttributeConverter<
  number | null | undefined
> = {
  fromAttribute(value: string | null): number | undefined {
    if (value === null || value.trim() === '') {
      return undefined;
    }
    const number = Number(value);
    return Number.isNaN(number) ? undefined : number;
  },
  toAttribute(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : `${value}`;
  }
};
