import _import from 'eslint-plugin-import';
import { fixupPluginRules } from '@eslint/compat';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default [
  {
    ignores: ['**/dist/', '**/static/', '**/public/',],
  },
  ...compat.extends('plugin:vue/vue3-essential', 'eslint:recommended').map((config) => ({
    ...config,
    files: ['**/*.vue', '**/*.js', '**/*.jsx', '**/*.cjs', '**/*.mjs'],
  })),
  {
    files: ['**/*.vue', '**/*.js', '**/*.jsx', '**/*.cjs', '**/*.mjs'],

    plugins: {
      import: fixupPluginRules(_import),
    },

    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },

    settings: {
      'import/resolver': {
        alias: {
          map: [['@', './src']],
          extensions: ['.js', '.vue', '.json'],
        },
      },
    },

    rules: {
      'no-debugger': 'off',
      'no-console': 'warn',

      'vue/html-self-closing': [
        'error',
        {
          html: {
            void: 'always',
            normal: 'always',
            component: 'always',
          },

          svg: 'always',
          math: 'always',
        },
      ],

      'comma-dangle': [
        'error',
        {
          arrays: 'always-multiline',
          objects: 'always-multiline',
          imports: 'always-multiline',
          exports: 'always-multiline',
          functions: 'never',
        },
      ],

      'no-unused-expressions': 0,
      'vue/attributes-order': 'error',
      'vue/order-in-components': 'error',
      'vue/multi-word-component-names': 'error',
      'vue/this-in-template': 'error',
      'vue/no-unused-properties': 'warn',
      'semi': 'warn',

      'quotes': [
        'error',
        'single',
        {
          avoidEscape: true,
          allowTemplateLiterals: false,
        },
      ],

      'quote-props': ['error', 'consistent'],

      'vue/script-indent': [
        'error',
        2,
        {
          baseIndent: 1,
          switchCase: 1,
        },
      ],

      'vue/padding-line-between-blocks': 2,
      'no-await-in-loop': 'error',
      'no-promise-executor-return': 'error',
      'require-atomic-updates': 'error',
      'max-nested-callbacks': 'error',
      'no-return-await': 'error',
      'prefer-promise-reject-errors': 'error',
      'prefer-const': 'error',
      'import/newline-after-import': 'error',
      'no-undef': 'off',
      'vue/no-deprecated-slot-attribute': 'off',
    },
  },
];
