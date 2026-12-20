import { defineConfig } from 'oxlint';

export default defineConfig({
  categories: {
    correctness: 'error',
    suspicious: 'error',
  },
  ignorePatterns: ['.next', 'next-env.d.ts'],
  plugins: ['react', 'nextjs', 'typescript', 'jsx-a11y', 'import'],
  rules: {
    'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
    'react/exhaustive-deps': 'error',
    'react/react-in-jsx-scope': 'off',
    'react/rules-of-hooks': 'error',
  },
});
