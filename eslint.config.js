const { FlatCompat } = require('@eslint/eslintrc');
const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const reactPlugin = require('eslint-plugin-react');
const airbnbBase = require('eslint-config-airbnb');
const airbnbHooks = require('eslint-config-airbnb/hooks');
const alias = require('eslint-import-resolver-alias');
const globals = require('globals');

const compat = new FlatCompat({
  baseDirectory: process.cwd(),
  resolvePluginsRelativeTo: __dirname,
});

module.exports = [
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      react: reactPlugin,
    },
    settings: {
      react: {
        pragma: 'React',
        version: '18.0',
      },
      'import/resolver': {
        typescript: {
          project: './src/tsconfig.json',
        },
        alias: {
          map: [
            ['@', './src'],
            ['core', '../types/exposes'],
          ],
          extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
          moduleDirectory: ['node_modules', './'],
        },
      },
    },
    rules: {
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/ban-ts-ignore': 'off',
      '@typescript-eslint/camelcase': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-undef': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      'import/prefer-default-export': 'off',
      'no-console': 'warn',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-eval': 'error',
      'react/function-component-definition': 'off',
      'react/jsx-filename-extension': [
        2,
        {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      ],
      'react/react-in-jsx-scope': 'off',
    },
  },
  {
    files: ['src/stores/*.store.ts'], // Apply to all Store files
    rules: {
      'no-param-reassign': 'off',
    },
  },

  ...compat.extends('airbnb', 'airbnb/hooks'),

  {
    files: ['src/App.tsx'],
    rules: {
      'no-undef': 'off',
    },
  },
  {
    files: ['src/**/*.tsx'], // Apply to all TypeScript React files
    rules: {
      'react/jsx-filename-extension': 'off',
      'react/require-default-props': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react/destructuring-assignment': 'off',
      'react/function-component-definition': 'off',
      // Turn off base no-unused-vars rule
      'no-unused-vars': 'off',

      // Use @typescript-eslint/no-unused-vars and configure it
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          ignoreRestSiblings: true, // Ignore rest siblings
          vars: 'all', // Check all variables
          args: 'after-used', // Only check args that are used after
        },
      ],
      'react/jsx-props-no-spreading': 'off',
      'jsx-a11y/anchor-is-valid': 'off',
      'react/jsx-no-useless-fragment': 'off',
    },
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'], // Apply to all Javascript and TypeScript files
    rules: {
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          jsx: 'never',
          ts: 'never',
          tsx: 'never',
        },
      ],
      'react/jsx-filename-extension': [
        'error',
        {
          extensions: ['.js', '.jsx', '.ts', '.tsx'], // Allow JSX in .tsx files
        },
      ],
      'linebreak-style': 'off',
    },
  },
  {
    files: ['src/interfaces/*.interfaces.ts'], // Apply to all Interfaces files
    rules: {
      'no-unused-vars': 'off',
    },
  },
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'], // Apply to all Javascript and TypeScript files in src
    rules: {
      'no-shadow': 'off',
      'no-alert': 'off',
      '@typescript-eslint/no-shadow': ['error'],
      'import/no-extraneous-dependencies': 'off',
      'no-nested-ternary': 'off',
      'no-underscore-dangle': 'off',
      'brace-style': 'off',
      'class-methods-use-this': 'off',
      'no-plusplus': 'off',
      'no-await-in-loop': 'off',
      'no-unused-vars': 'off',
    },
  },
];
