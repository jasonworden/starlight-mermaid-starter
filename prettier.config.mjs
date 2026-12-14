/** @type {import("prettier").Config} */
export default {
  // Lays out the source inside `mermaid` fences.
  plugins: ['@mermaid-lint/prettier-plugin'],
  printWidth: 100,
  proseWrap: 'preserve',
  singleQuote: true,
  tabWidth: 2,
  useTabs: false,
  overrides: [
    {
      files: ['*.md', '**/*.md'],
      options: {
        singleQuote: false,
      },
    },
  ],
};
