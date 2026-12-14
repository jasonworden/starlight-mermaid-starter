import mermaid from '@mermaid-lint/markdownlint';

export default {
  globs: [
    'README.md',
    'src/content/**/*.{md,mdx}',
    'AGENTS.md',
    'CLAUDE.md',
    'CODE_OF_CONDUCT.md',
    'CHANGELOG.md',
    'CONTRIBUTING.md',
    'SECURITY.md',
    '.github/**/*.md',
  ],
  ignores: ['node_modules/**', 'dist/**', '.astro/**'],
  // Reports a `mermaid` fence that does not parse, with its line and column.
  customRules: mermaid,
  config: {
    default: true,
    MD013: false,
    // The changelog repeats Added/Fixed under each version, as Keep a Changelog does.
    MD024: { siblings_only: true },
    MD010: { code_blocks: false },
    MD033: false,
    // Starlight pages take their title from frontmatter, not from a first-line heading.
    MD041: false,
  },
};
