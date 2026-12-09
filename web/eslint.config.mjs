import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';

/**
 * Elements an app must not render directly. `@moonwitness/ui` owns these
 * controls, so raw usage is how product UIs drift away from the design
 * system. `no-restricted-syntax` is a core ESLint rule, so this needs no
 * extra plugin.
 */
const FORBIDDEN_ELEMENTS = ['button', 'input', 'select', 'textarea', 'form', 'label', 'table'];

/** The design system itself is the only place a native control may appear. */
const DESIGN_SYSTEM_FILES = [
  '**/packages/ui/**',
  '**/packages/ui-catalog/**',
  '**/apps/ui-catalog/**',
  '**/node_modules/**',
];

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettierConfig,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports' }],
    },
  },
  {
    files: ['**/*.{jsx,tsx}'],
    ignores: DESIGN_SYSTEM_FILES,
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: `JSXOpeningElement[name.name=/^(${FORBIDDEN_ELEMENTS.join('|')})$/]`,
          message:
            'Raw native form/table elements are forbidden in app code — use the ' +
            '@moonwitness/ui component instead (Button, Input, Select, Textarea, Field, Label, Table).',
        },
      ],
    },
  },
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/coverage/**', '**/.env*', '.plan/**'],
  }
);
