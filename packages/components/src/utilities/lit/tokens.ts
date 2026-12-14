// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { CSSResult, unsafeCSS } from 'lit';
import type { CSSDesignToken } from '@microsoft/fast-foundation';

/**
 * Get the CSS custom property reference (`var(--token-name)`) of a design token
 * as a Lit CSS value.
 *
 * The FAST design token system emits the CSS custom properties of the tokens
 * on the design system roots (and on the elements overriding a token value).
 * As CSS custom properties are inherited through the shadow DOM boundaries, Lit
 * components can consume them as plain CSS variables.
 *
 * @param token - The design token
 * @returns The CSS variable reference
 *
 * @internal
 */
export function cssToken(token: CSSDesignToken<any>): CSSResult {
  return unsafeCSS(token.createCSS());
}
