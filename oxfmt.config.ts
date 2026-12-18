import { defineConfig } from 'oxfmt';

export default defineConfig({
  ignorePatterns: ['CHANGELOG.md', 'package-lock.json'],
  printWidth: 140,
  singleQuote: true,
  sortImports: {
    newlinesBetween: false,
  },
  trailingComma: 'all',
});
