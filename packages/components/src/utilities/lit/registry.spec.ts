// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { getDefinitionOptions, litRegistry } from './registry.js';

interface TestOptions {
  separator: string;
  indicator: string;
}

class TestElement extends HTMLElement {
  static definitionOptions: TestOptions = {
    separator: '/',
    indicator: 'x'
  };
}

const jpTest = litRegistry<TestOptions>('registry-test', TestElement);

describe('litRegistry', () => {
  it('should define the element with the default options', () => {
    jpTest().register();

    const element = document.createElement('jp-registry-test');
    expect(element).toBeInstanceOf(TestElement);
    expect(getDefinitionOptions<TestOptions>(element)).toEqual({
      separator: '/',
      indicator: 'x'
    });
  });

  it('should merge the definition options with the default ones', () => {
    jpTest({ separator: '>', indicator: undefined }).register(undefined, {
      elementPrefix: 'custom'
    });

    const element = document.createElement('custom-registry-test');
    expect(element).toBeInstanceOf(TestElement);
    expect(getDefinitionOptions<TestOptions>(element)).toEqual({
      separator: '>',
      indicator: 'x'
    });
    // The default options are unchanged
    expect(TestElement.definitionOptions.separator).toEqual('/');
    expect(
      getDefinitionOptions<TestOptions>(
        document.createElement('jp-registry-test')
      ).separator
    ).toEqual('/');
  });

  it('should not redefine an element', () => {
    jpTest({ separator: '|' }).register();

    expect(
      getDefinitionOptions<TestOptions>(
        document.createElement('jp-registry-test')
      ).separator
    ).toEqual('/');
  });

  it('should define the element with another prefix', () => {
    jpTest().register(undefined, { elementPrefix: 'other' });

    const element = document.createElement('other-registry-test');
    expect(element).toBeInstanceOf(TestElement);
    expect(element.constructor).not.toBe(TestElement);
  });
});
