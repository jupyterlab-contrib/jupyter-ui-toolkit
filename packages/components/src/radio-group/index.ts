// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { radioGroupStyles as styles } from './radio-group.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Radio group orientations
 *
 * @public
 */
export type RadioGroupOrientation = 'horizontal' | 'vertical';

/**
 * The radio element interface used by the radio group.
 */
interface RadioControl extends HTMLElement {
  checked: boolean;
  disabled: boolean;
  readOnly: boolean;
  value: string;
}

/**
 * RadioGroup class
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#radiogroup | ARIA radiogroup }.
 *
 * @slot label - The slot for the label
 * @slot - The default slot for radio buttons
 * @csspart positioning-region - The positioning region for laying out the radios
 * @fires change - Fires a custom 'change' event when the value changes
 *
 * @public
 * @tagname jp-radio-group
 */
class JupyterRadioGroup extends LitElement {
  static styles = styles;

  /**
   * When true, the child radios will be immutable by user interaction.
   *
   * @public
   * @remarks
   * HTML Attribute: readonly
   */
  @property({ attribute: 'readonly', type: Boolean, reflect: true })
  readOnly = false;

  /**
   * Disables the radio group and child radios.
   *
   * @public
   * @remarks
   * HTML Attribute: disabled
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /**
   * The name of the radio group. Setting this value will set the name value
   * for all child radio elements.
   *
   * @public
   * @remarks
   * HTML Attribute: name
   */
  @property({ reflect: true })
  name?: string;

  /**
   * The value of the checked radio.
   *
   * @public
   * @remarks
   * HTML Attribute: value
   */
  @property({ reflect: true })
  value?: string;

  /**
   * The orientation of the group
   *
   * @public
   * @remarks
   * HTML Attribute: orientation
   */
  @property({ reflect: true })
  orientation: RadioGroupOrientation = 'horizontal';

  /**
   * The invalid state, forwarded to the child radios.
   *
   * @public
   * @remarks
   * HTML Attribute: aria-invalid
   */
  @property({ attribute: 'aria-invalid', reflect: true })
  ariaInvalid: string | null;

  /**
   * The radios assigned to the default slot.
   *
   * @internal
   */
  slottedRadioButtons: RadioControl[] = [];

  private _selectedRadio: RadioControl | null = null;
  private _focusedRadio: RadioControl | null = null;
  private _direction: 'ltr' | 'rtl' = 'ltr';
  /**
   * Whether the first update is done; the change event is not emitted for the
   * initial value.
   */
  private _initialized = false;

  constructor() {
    super();
    this.addEventListener('click', this._handleClick);
    this.addEventListener('keydown', this._handleKeydown);
    this.addEventListener('focusout', this._handleFocusOut);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'radiogroup');
    this._direction =
      this.closest<HTMLElement>('[dir]')?.dir === 'rtl' ? 'rtl' : 'ltr';
    // On reconnection, the slot assignment does not change, so `slotchange`
    // is not fired: restore the listeners removed in `disconnectedCallback`.
    this.slottedRadioButtons.forEach(radio => {
      radio.addEventListener('change', this._handleRadioChange);
    });
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.slottedRadioButtons.forEach(radio => {
      radio.removeEventListener('change', this._handleRadioChange);
    });
  }

  protected render(): unknown {
    return html`<slot name="label"></slot>
      <div
        class="positioning-region ${this.orientation === 'horizontal'
          ? 'horizontal'
          : 'vertical'}"
        part="positioning-region"
      >
        <slot @slotchange=${this._handleSlotChange}></slot>
      </div>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    this.setAttribute('aria-disabled', `${this.disabled}`);
    this.setAttribute('aria-readonly', `${this.readOnly}`);

    const radios = this.slottedRadioButtons;
    if (changedProperties.has('readOnly') && this._initialized) {
      radios.forEach(radio => {
        radio.readOnly = this.readOnly;
      });
    }
    if (changedProperties.has('disabled') && this._initialized) {
      radios.forEach(radio => {
        radio.disabled = this.disabled;
      });
    }
    const name = this.name;
    if (changedProperties.has('name') && name !== undefined) {
      radios.forEach(radio => {
        radio.setAttribute('name', name);
      });
    }
    if (changedProperties.has('ariaInvalid')) {
      this._updateAriaInvalid();
    }
    if (changedProperties.has('value')) {
      radios.forEach(radio => {
        if (radio.value === this.value) {
          radio.checked = true;
          this._selectedRadio = radio;
        }
      });
      if (this._initialized) {
        this.dispatchEvent(
          new CustomEvent('change', {
            bubbles: true,
            composed: true,
            cancelable: true
          })
        );
      }
    }
    this._initialized = true;
  }

  private get _parentToolbar(): HTMLElement | null {
    return this.closest('[role="toolbar"]');
  }

  private get _isInsideToolbar(): boolean {
    return !!this._parentToolbar;
  }

  /**
   * Whether the group is inside a toolbar component, which handles the arrow
   * keys navigation itself.
   *
   * TODO: update when migrating the toolbar to Lit.
   */
  private get _isInsideFoundationToolbar(): boolean {
    return !!(this._parentToolbar as any)?.['$fastController'];
  }

  private _handleSlotChange(event: Event): void {
    this.slottedRadioButtons.forEach(radio => {
      radio.removeEventListener('change', this._handleRadioChange);
    });
    this.slottedRadioButtons = (event.target as HTMLSlotElement)
      .assignedElements()
      .filter(element => element.matches('[role=radio]')) as RadioControl[];
    if (this.slottedRadioButtons.length > 0) {
      this._setupRadioButtons();
    }
    this._updateAriaInvalid();
  }

  private _updateAriaInvalid(): void {
    this.slottedRadioButtons.forEach(radio => {
      radio.setAttribute(
        'aria-invalid',
        this.getAttribute('aria-invalid') ?? 'false'
      );
    });
  }

  private _setupRadioButtons(): void {
    const radios = this.slottedRadioButtons;
    const checkedRadios = radios.filter(radio => radio.hasAttribute('checked'));
    if (checkedRadios.length > 1) {
      checkedRadios[checkedRadios.length - 1].checked = true;
    }

    let foundMatchingVal = false;
    radios.forEach(radio => {
      if (this.name !== undefined) {
        radio.setAttribute('name', this.name);
      }
      if (this.disabled) {
        radio.disabled = true;
      }
      if (this.readOnly) {
        radio.readOnly = true;
      }
      if (this.value && this.value === radio.value) {
        this._selectedRadio = radio;
        this._focusedRadio = radio;
        radio.checked = true;
        radio.setAttribute('tabindex', '0');
        foundMatchingVal = true;
      } else {
        if (!this._isInsideFoundationToolbar) {
          radio.setAttribute('tabindex', '-1');
        }
        radio.checked = false;
      }
      radio.addEventListener('change', this._handleRadioChange);
    });

    if (this.value === undefined && radios.length > 0) {
      if (checkedRadios.length > 0 && !foundMatchingVal) {
        const lastCheckedRadio = checkedRadios[checkedRadios.length - 1];
        lastCheckedRadio.checked = true;
        this._focusedRadio = lastCheckedRadio;
        lastCheckedRadio.setAttribute('tabindex', '0');
      } else {
        radios[0].setAttribute('tabindex', '0');
        this._focusedRadio = radios[0];
      }
    }
  }

  private _handleRadioChange = (event: Event): void => {
    const changedRadio = event.target as RadioControl;
    if (changedRadio.checked) {
      this.slottedRadioButtons.forEach(radio => {
        if (radio !== changedRadio) {
          radio.checked = false;
          if (!this._isInsideFoundationToolbar) {
            radio.setAttribute('tabindex', '-1');
          }
        }
      });
      this._selectedRadio = changedRadio;
      this.value = changedRadio.value;
      changedRadio.setAttribute('tabindex', '0');
      this._focusedRadio = changedRadio;
    }
    event.stopPropagation();
  };

  private _moveToRadioByIndex(group: RadioControl[], index: number): void {
    const radio = group[index];
    if (!this._isInsideToolbar) {
      radio.setAttribute('tabindex', '0');
      if (radio.readOnly) {
        this.slottedRadioButtons.forEach(nextRadio => {
          if (nextRadio !== radio) {
            nextRadio.setAttribute('tabindex', '-1');
          }
        });
      } else {
        radio.checked = true;
        this._selectedRadio = radio;
      }
    }
    this._focusedRadio = radio;
    radio.focus();
  }

  private _handleFocusOut = (event: FocusEvent): void => {
    const group = this.slottedRadioButtons;
    const radio = event.target as RadioControl | null;
    const index = radio !== null ? group.indexOf(radio) : 0;
    const focusedIndex = this._focusedRadio
      ? group.indexOf(this._focusedRadio)
      : -1;
    if (
      (focusedIndex === 0 && index === focusedIndex) ||
      (focusedIndex === group.length - 1 && focusedIndex === index)
    ) {
      if (!this._selectedRadio) {
        this._focusedRadio = group[0];
        this._focusedRadio.setAttribute('tabindex', '0');
        group.forEach(nextRadio => {
          if (nextRadio !== this._focusedRadio) {
            nextRadio.setAttribute('tabindex', '-1');
          }
        });
      } else {
        this._focusedRadio = this._selectedRadio;
        if (!this._isInsideFoundationToolbar) {
          this._selectedRadio.setAttribute('tabindex', '0');
          group.forEach(nextRadio => {
            if (nextRadio !== this._selectedRadio) {
              nextRadio.setAttribute('tabindex', '-1');
            }
          });
        }
      }
    }
  };

  private _handleClick = (event: MouseEvent): void => {
    const radio = event.target as RadioControl | null;
    if (radio) {
      const group = this.slottedRadioButtons;
      if (radio.checked || group.indexOf(radio) === 0) {
        radio.setAttribute('tabindex', '0');
        this._selectedRadio = radio;
      } else {
        radio.setAttribute('tabindex', '-1');
        this._selectedRadio = null;
      }
      this._focusedRadio = radio;
    }
    event.preventDefault();
  };

  private _checkFocusedRadio(): void {
    const radio = this._focusedRadio;
    if (radio !== null && !radio.readOnly && !radio.checked) {
      radio.checked = true;
      radio.setAttribute('tabindex', '0');
      radio.focus();
      this._selectedRadio = radio;
    }
  }

  private _moveRight(event: KeyboardEvent): void {
    const group = this.slottedRadioButtons;
    let index = this._focusedRadio ? group.indexOf(this._focusedRadio) + 1 : 1;
    if (
      index === group.length &&
      this._isInsideToolbar &&
      event.key === 'ArrowRight'
    ) {
      (this.nextElementSibling as HTMLElement | null)?.focus();
      return;
    } else if (index === group.length) {
      index = 0;
    }
    // Loop to get to the next radio that is not disabled; matching the native
    // radio group, which does not select an item if there is only 1 in the group.
    // The loop is limited to one pass through the radios, in case the focused
    // radio is not in the group anymore.
    for (
      let steps = 0;
      index < group.length && group.length > 1 && steps < group.length;
      steps++
    ) {
      if (!group[index].disabled) {
        this._moveToRadioByIndex(group, index);
        break;
      } else if (
        this._focusedRadio &&
        index === group.indexOf(this._focusedRadio)
      ) {
        break;
      } else if (index + 1 >= group.length) {
        if (this._isInsideToolbar) {
          break;
        } else {
          index = 0;
        }
      } else {
        index += 1;
      }
    }
  }

  private _moveLeft(event: KeyboardEvent): void {
    const group = this.slottedRadioButtons;
    let index = this._focusedRadio ? group.indexOf(this._focusedRadio) - 1 : 0;
    index = index < 0 ? group.length - 1 : index;
    const previousIndex = this._focusedRadio
      ? group.indexOf(this._focusedRadio) - 1
      : 0;
    if (
      previousIndex < 0 &&
      this._isInsideToolbar &&
      event.key === 'ArrowLeft'
    ) {
      (this.previousElementSibling as HTMLElement | null)?.focus();
      return;
    }
    // Loop to get to the previous radio that is not disabled, limited to one
    // pass through the radios.
    for (
      let steps = 0;
      index >= 0 && group.length > 1 && steps < group.length;
      steps++
    ) {
      if (!group[index].disabled) {
        this._moveToRadioByIndex(group, index);
        break;
      } else if (
        this._focusedRadio &&
        index === group.indexOf(this._focusedRadio)
      ) {
        break;
      } else if (index - 1 < 0) {
        index = group.length - 1;
      } else {
        index -= 1;
      }
    }
  }

  /**
   * Keyboard handling per https://w3c.github.io/aria-practices/#for-radio-groups-not-contained-in-a-toolbar
   * The navigation is different when there is an ancestor with role='toolbar'.
   */
  private _handleKeydown = (event: KeyboardEvent): void => {
    const key = event.key;
    const isArrowKey = [
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowUp'
    ].includes(key);
    if (isArrowKey && this._isInsideFoundationToolbar) {
      return;
    }
    switch (key) {
      case 'Enter':
        this._checkFocusedRadio();
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        if (this._direction === 'ltr') {
          this._moveRight(event);
        } else {
          this._moveLeft(event);
        }
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        if (this._direction === 'ltr') {
          this._moveLeft(event);
        } else {
          this._moveRight(event);
        }
        break;
      default:
        return;
    }
    // The FAST template prevented the default action of the handled keys.
    event.preventDefault();
  };
}

/**
 * A function that returns a {@link RadioGroup} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-radio-group>`
 */
export const jpRadioGroup = litRegistry('radio-group', JupyterRadioGroup);

export { JupyterRadioGroup as RadioGroup, styles as radioGroupStyles };
