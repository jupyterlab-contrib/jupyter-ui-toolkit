// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { unsafeCSS } from 'lit';
import { ambientShadow, directionalShadow } from '../styles/elevation.js';

/**
 * Applies the box-shadow CSS rule set to the elevation formula.
 * Control this formula with the --elevation CSS Custom Property
 * by setting --elevation to a number.
 *
 * Lit version of `styles/elevation.ts`.
 */
export const elevation = unsafeCSS(
  `box-shadow: ${ambientShadow}, ${directionalShadow};`
);
