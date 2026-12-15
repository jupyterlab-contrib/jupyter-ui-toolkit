// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import type { ComplexAttributeConverter } from 'lit';

/**
 * Converter between a nullable number property and its attribute.
 *
 * Lit version of the FAST `nullableNumberConverter`: a missing attribute or a
 * value that is not a number gives `null`.
 *
 * @internal
 */
export const nullableNumberConverter: ComplexAttributeConverter<
  number | null | undefined
> = {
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
