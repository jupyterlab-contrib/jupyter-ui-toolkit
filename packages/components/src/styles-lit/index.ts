// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

/**
 * Shared styles for the components migrated to Lit.
 *
 * This folder is temporary: it mirrors `src/styles` (written with the FAST
 * `css` helper, which cannot be used in Lit components) during the migration.
 * The FAST version of a style can be removed when no FAST component uses it
 * anymore; this folder will then replace `src/styles`.
 *
 * Conversion of the FAST style helpers:
 * - `display('inline-flex')` -> `:host([hidden]) { display: none !important; } :host { display: inline-flex; }`
 * - `focusVisible` -> `focus-visible`
 * - `forcedColorsStylesheetBehavior(...)` -> `@media (forced-colors: active) { ... }`
 * - `appearanceBehavior('accent', ...)` -> `:host([appearance='accent'])` selectors
 * - `disabledCursor` -> `not-allowed`
 * - `SystemColors.ButtonFace` (fast-web-utilities) -> `ButtonFace` (CSS system color keyword)
 * - design tokens -> `cssToken(token)` (`var(--token-name)`)
 */

export * from './elevation.js';
export * from './patterns/index.js';
export * from './size.js';
