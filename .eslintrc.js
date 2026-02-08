module.exports = {
  root: true, // This makes sure ESLint looks for this config in the root of the project
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended', // React rules
    'plugin:react-hooks/recommended', // React Hooks rules
    'plugin:@typescript-eslint/recommended', // TypeScript rules
    'plugin:prettier/recommended', // Prettier integration with ESLint
    'prettier',
  ],
  ignorePatterns: ['dist', '.eslint.cjs', 'vite.config.ts'],
  parser: '@typescript-eslint/parser', // Use the TypeScript parser
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true, // Enable JSX support
    },
  },
  plugins: [
    'react', // React plugin
    'react-hooks', // React Hooks plugin
    '@typescript-eslint', // TypeScript plugin
    'prettier', // Prettier plugin
  ],
  rules: {
    'prettier/prettier': 'error', // Treat Prettier issues as errors
    'react/react-in-jsx-scope': 'off', // No need to import React in JSX (React 17+)
    'react/prop-types': 'off', // No need for PropTypes with TypeScript
    '@typescript-eslint/explicit-module-boundary-types': 'off', // Optional: Disable explicit return types in functions
    '@typescript-eslint/no-explicit-any': 'warn', // Warn on `any` type usage (can be adjusted)
    'react-hooks/rules-of-hooks': 'error', // Enforce React hooks rules
    'react-hooks/exhaustive-deps': 'warn', // Enforce exhaustive dependencies for `useEffect`
  },
  settings: {
    react: {
      version: 'detect', // Automatically detect the React version
    },
  },
};
