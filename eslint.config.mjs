import js from '@eslint/js';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import reactCompiler from 'eslint-plugin-react-compiler';
import unusedImports from 'eslint-plugin-unused-imports';

export default [
  {
    ignores: [
      '**/node_modules',
      '**/.next/**/*',
      '**/_next/**/*',
      '**/.vscode/**/*',
      '**/dist/**/*',
      '**/public',
      '**/build',
      '**/coverage',
      '*.config.js',
      '*.config.mjs'
    ]
  },

  js.configs.recommended,
  ...nextCoreWebVitals,
  ...nextTypescript,

  {
    rules: {
      'no-console': 'warn',
      'no-alert': 'warn',
      'no-template-curly-in-string': 'error',
      'array-callback-return': 'warn',
      'default-case': ['warn', { commentPattern: '^no default$' }],
      eqeqeq: ['warn', 'smart'],
      'no-self-compare': 'warn',
      'no-unmodified-loop-condition': 'warn',
      'no-unreachable-loop': 'warn',
      'no-unused-private-class-members': 'warn',
      'no-use-before-define': ['warn', { functions: false, classes: false, variables: false }],
      'no-global-assign': 'warn',
      'no-unsafe-negation': 'warn',
      'no-new-native-nonconstructor': 'warn'
    }
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      'unused-imports': unusedImports,
      'react-compiler': reactCompiler
    },
    rules: {
      'react-compiler/react-compiler': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-empty-function': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-require-imports': 'warn',
      '@typescript-eslint/no-useless-constructor': 'warn',
      '@typescript-eslint/prefer-literal-enum-member': 'error',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-expressions': [
        'error',
        {
          allowShortCircuit: true,
          allowTernary: true,
          allowTaggedTemplates: true
        }
      ],
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      'no-useless-constructor': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': ['warn', { args: 'none', ignoreRestSiblings: true }]
    }
  },
  {
    files: ['**/*.d.ts', 'test/**/*'],
    rules: {
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-require-imports': 'off'
    }
  }
];
