module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/eslint-recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
    'plugin:storybook/recommended'
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: 'tsconfig.json',
    sourceType: 'module'
  },
  plugins: ['@typescript-eslint'],
  rules: {
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {
        args: 'none'
      }
    ],
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-namespace': 'off',
    '@typescript-eslint/no-use-before-define': 'off',
    // FAST mixins rely on a class and an interface sharing the same name
    // (merged by `applyMixins`), which this rule reports.
    '@typescript-eslint/no-unsafe-declaration-merging': 'off',
    // Was a warning in the typescript-eslint v5 recommended set, moved to the
    // `strict` set since v6. Keep it as before.
    '@typescript-eslint/no-non-null-assertion': 'warn',
    // `@typescript-eslint/quotes` was removed in typescript-eslint v8.
    quotes: [
      'error',
      'single',
      {
        avoidEscape: true,
        allowTemplateLiterals: false
      }
    ],
    curly: ['error', 'all'],
    eqeqeq: 'error',
    'prefer-arrow-callback': 'error'
  }
};
