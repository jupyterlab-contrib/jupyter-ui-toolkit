// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  baseHeightMultiplier,
  density,
  designUnit,
  elementScale
} from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * A formula to retrieve the control height.
 * Use this as the value of any CSS property that
 * accepts a pixel size.
 *
 * Lit version of `styles/size.ts`.
 */
export const heightNumber = css`(${t(baseHeightMultiplier)} + ${t(
  density
)} + ${t(elementScale)}) * ${t(designUnit)}`;
