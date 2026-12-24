// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import { DesignToken } from '@microsoft/fast-foundation';
import { Swatch } from '../color/swatch.js';
import {
  accentFillFocus,
  accentForegroundRest,
  baseHeightMultiplier,
  bodyFont,
  controlCornerRadius,
  density,
  designUnit,
  disabledOpacity,
  focusStrokeWidth,
  neutralFillActive,
  neutralFillHover,
  neutralFillRecipe,
  neutralFillRest,
  neutralFillStealthActive,
  neutralFillStealthHover,
  neutralFillStealthRecipe,
  neutralFillStealthRest,
  neutralForegroundRest,
  strokeWidth,
  typeRampBaseFontSize,
  typeRampBaseLineHeight,
  typeRampPlus1FontSize
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Tree item expand collapse button size CSS Partial
 * @public
 */
export const expandCollapseButtonSize = css`(((${t(baseHeightMultiplier)} + ${t(
  density
)}) * 0.5 + 2) * ${t(designUnit)})`;

const expandCollapseHoverBehavior = DesignToken.create<Swatch>(
  'tree-item-expand-collapse-hover'
).withDefault((target: HTMLElement) => {
  const recipe = neutralFillStealthRecipe.getValueFor(target);
  return recipe.evaluate(target, recipe.evaluate(target).hover).hover;
});

const selectedExpandCollapseHoverBehavior = DesignToken.create<Swatch>(
  'tree-item-expand-collapse-selected-hover'
).withDefault((target: HTMLElement) => {
  const baseRecipe = neutralFillRecipe.getValueFor(target);
  const buttonRecipe = neutralFillStealthRecipe.getValueFor(target);
  return buttonRecipe.evaluate(target, baseRecipe.evaluate(target).rest).hover;
});

/**
 * Styles for Tree Item
 * @public
 */
export const treeItemStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: block;
    contain: content;
    position: relative;
    outline: none;
    color: ${t(neutralForegroundRest)};
    background: ${t(neutralFillStealthRest)};
    cursor: pointer;
    font-family: ${t(bodyFont)};
    --tree-item-nested-width: 0;
  }

  :host(:focus) > .positioning-region {
    outline: none;
  }

  :host(:focus) .content-region {
    outline: none;
  }

  :host(:focus-visible) .positioning-region {
    border-color: ${t(accentFillFocus)};
    box-shadow: 0 0 0 calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px)
      ${t(accentFillFocus)} inset;
    color: ${t(neutralForegroundRest)};
  }

  .positioning-region {
    display: flex;
    position: relative;
    box-sizing: border-box;
    background: ${t(neutralFillStealthRest)};
    border: transparent calc(${t(strokeWidth)} * 1px) solid;
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    height: calc((${heightNumber} + 1) * 1px);
  }

  .positioning-region::before {
    content: '';
    display: block;
    width: var(--tree-item-nested-width);
    flex-shrink: 0;
  }

  :host(:not([disabled])) .positioning-region:hover {
    background: ${t(neutralFillStealthHover)};
  }

  :host(:not([disabled])) .positioning-region:active {
    background: ${t(neutralFillStealthActive)};
  }

  .content-region {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    width: 100%;
    min-width: 0;
    height: calc(${heightNumber} * 1px);
    margin-inline-start: calc(${t(designUnit)} * 2px + 8px);
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    font-weight: 400;
  }

  .items {
    /* TODO: adaptive typography https://github.com/microsoft/fast/issues/2432 */
    font-size: calc(1em + (${t(designUnit)} + 16) * 1px);
  }

  .expand-collapse-button {
    background: none;
    border: none;
    outline: none;
    /* TODO: adaptive typography https://github.com/microsoft/fast/issues/2432 */
    width: calc(${expandCollapseButtonSize} * 1px);
    height: calc(${expandCollapseButtonSize} * 1px);
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    margin-left: 6px;
    margin-right: 6px;
  }

  .expand-collapse-glyph {
    /* TODO: adaptive typography https://github.com/microsoft/fast/issues/2432 */
    width: calc((16 + ${t(density)}) * 1px);
    height: calc((16 + ${t(density)}) * 1px);
    transition: transform 0.1s linear;

    pointer-events: none;
    fill: currentcolor;
  }

  .start,
  .end {
    display: flex;
    fill: currentcolor;
  }

  ::slotted(svg),
  ::slotted(jp-icon) {
    /* TODO: adaptive typography https://github.com/microsoft/fast/issues/2432 */
    width: 16px;
    height: 16px;

    /* Something like that would do if the typography is adaptive
    font-size: inherit;
    width: ${t(typeRampPlus1FontSize)};
    height: ${t(typeRampPlus1FontSize)};
    */
  }

  .start {
    /* TODO: horizontalSpacing https://github.com/microsoft/fast/issues/2766 */
    margin-inline-end: calc(${t(designUnit)} * 2px + 2px);
  }

  .end {
    /* TODO: horizontalSpacing https://github.com/microsoft/fast/issues/2766 */
    margin-inline-start: calc(${t(designUnit)} * 2px + 2px);
  }

  :host([disabled]) .content-region {
    opacity: ${t(disabledOpacity)};
    cursor: not-allowed;
  }

  :host(.nested) .content-region {
    position: relative;
    /* Add left margin to collapse button size */
    margin-inline-start: calc(
      (
          ${expandCollapseButtonSize} +
            ((${t(baseHeightMultiplier)} + ${t(density)}) * 1.25)
        ) * 1px
    );
  }

  :host(.nested) .expand-collapse-button {
    position: absolute;
    inset-inline-start: var(
      --expand-collapse-button-nested-width,
      calc(
        (
            ${expandCollapseButtonSize} +
              ((${t(baseHeightMultiplier)} + ${t(density)}) * 1.25)
          ) * -1px
      )
    );
  }

  :host(:dir(rtl)) .expand-collapse-glyph {
    transform: rotate(180deg);
  }

  :host([expanded]) > .positioning-region .expand-collapse-glyph {
    transform: rotate(90deg);
  }

  :host(.nested:not([disabled])) .expand-collapse-button:hover {
    background: ${t(expandCollapseHoverBehavior)};
  }

  :host([selected]) .positioning-region {
    background: ${t(neutralFillRest)};
  }

  :host([selected]:not([disabled])) .positioning-region:hover {
    background: ${t(neutralFillHover)};
  }

  :host([selected]:not([disabled])) .positioning-region:active {
    background: ${t(neutralFillActive)};
  }

  :host([selected]:not([disabled])) .expand-collapse-button:hover {
    background: ${t(selectedExpandCollapseHoverBehavior)};
  }

  :host([selected])::after {
    /* The background needs to be calculated based on the selected background state
       for this control. We currently have no way of changing that, so setting to
       accent-foreground-rest for the time being */
    background: ${t(accentForegroundRest)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    content: '';
    display: block;
    position: absolute;
    inset-inline-start: calc(${t(focusStrokeWidth)} * 1px);
    top: calc((${heightNumber} / 4) * 1px);
    width: 3px;
    height: calc((${heightNumber} / 2) * 1px);
  }

  slot[name='item']::slotted(*) {
    --tree-item-nested-width: 1em;
    --expand-collapse-button-nested-width: calc(
      (
          ${expandCollapseButtonSize} +
            ((${t(baseHeightMultiplier)} + ${t(density)}) * 1.25)
        ) * -1px
    );
  }

  @media (forced-colors: active) {
    :host {
      forced-color-adjust: none;
      border-color: transparent;
      background: Field;
      color: FieldText;
    }
    :host .content-region .expand-collapse-glyph {
      fill: FieldText;
    }
    :host .positioning-region:hover,
    :host([selected]) .positioning-region {
      background: Highlight;
    }
    :host .positioning-region:hover .content-region,
    :host([selected]) .positioning-region .content-region {
      color: HighlightText;
    }
    :host .positioning-region:hover .content-region .expand-collapse-glyph,
    :host .positioning-region:hover .content-region .start,
    :host .positioning-region:hover .content-region .end,
    :host([selected]) .content-region .expand-collapse-glyph,
    :host([selected]) .content-region .start,
    :host([selected]) .content-region .end {
      fill: HighlightText;
    }
    :host([selected])::after {
      background: Field;
    }
    :host(:focus-visible) .positioning-region {
      border-color: FieldText;
      box-shadow: 0 0 0 2px inset Field;
      color: FieldText;
    }
    :host([disabled]) .content-region,
    :host([disabled]) .positioning-region:hover .content-region {
      opacity: 1;
      color: GrayText;
    }
    :host([disabled]) .content-region .expand-collapse-glyph,
    :host([disabled]) .content-region .start,
    :host([disabled]) .content-region .end,
    :host([disabled])
      .positioning-region:hover
      .content-region
      .expand-collapse-glyph,
    :host([disabled]) .positioning-region:hover .content-region .start,
    :host([disabled]) .positioning-region:hover .content-region .end {
      fill: GrayText;
    }
    :host([disabled]) .positioning-region:hover {
      background: Field;
    }
    .expand-collapse-glyph,
    .start,
    .end {
      fill: FieldText;
    }
    :host(.nested) .expand-collapse-button:hover {
      background: Field;
    }
    :host(.nested) .expand-collapse-button:hover .expand-collapse-glyph {
      fill: FieldText;
    }
  }
`;
