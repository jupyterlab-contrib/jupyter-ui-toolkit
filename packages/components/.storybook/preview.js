import { themes } from 'storybook/theming';
import { allComponents } from '../src/custom-elements';
import { provideJupyterDesignSystem } from '../src/jupyter-design-system';
import { withTheme } from '../src/utilities/storybook';

// Register the components explicitly; the package is flagged as side-effect
// free, so a bare import would be tree-shaken from the production build.
provideJupyterDesignSystem().register(allComponents);

const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  options: {
    storySort: {
      order: ['Docs', 'Library']
    },
    isToolshown: true,
    enableShortcuts: false
  },
  docs: {
    theme: themes.dark
  },
  backgrounds: {
    options: {
      light: { name: 'light', value: '#f9f9f9' },
      dark: { name: 'dark', value: '#252526' }
    }
  }
};

const globalTypes = {
  accent: {
    name: 'Accent color',
    description: 'Theme accent color for components',
    toolbar: {
      title: 'Accent color',
      icon: 'paintbrush',
      // Array of plain string values or MenuItem shape (see below)
      items: [
        { value: '#006CBE', right: '🔵', title: 'blue' },
        { value: '#DA1A5F', title: 'pink' },
        { value: '#f2c812', title: 'yellow' }
      ],
      dynamicTitle: true
    }
  },
  density: {
    name: 'Density',
    description: 'UI element density',
    toolbar: {
      title: 'Density',
      icon: 'grow',
      items: [
        { value: -4, title: 'xsmall' },
        { value: -2, title: 'small' },
        { value: 0, title: 'medium' },
        { value: 2, title: 'large' },
        { value: 4, title: 'xlarge' }
      ],
      dynamicTitle: true
    }
  }
};

const initialGlobals = {
  accent: '#006CBE',
  density: 0,
  backgrounds: { value: 'dark' }
};

const preview = {
  parameters,
  globalTypes,
  initialGlobals,
  tags: ['autodocs'],
  decorators: [withTheme]
};

export default preview;
