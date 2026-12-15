// A grammar injection for the site's code blocks: a `mermaid` fence inside a Markdown or MDX code
// block is highlighted as Mermaid. Shiki's Markdown grammar highlights nested fences only for the
// languages it lists, and Mermaid is not one of them, so without this the diagram source in an
// example like the ones on the Writing diagrams page comes out in one colour. Registered with
// Expressive Code in astro.config.ts, after the Mermaid grammar it includes.
import type { mermaidGrammar } from '@merfolk-js/astro-mermaid-kit/grammar';

const FENCE = 'punctuation.definition.markdown';

export const mermaidInMarkdown: typeof mermaidGrammar = {
  name: 'mermaid-in-markdown',
  scopeName: 'markdown.mermaid-fence.injection',
  injectTo: ['text.html.markdown', 'source.mdx'],
  // `L:` puts the rule ahead of Markdown's own plain fenced block.
  injectionSelector: 'L:text.html.markdown, L:source.mdx',
  embeddedLangs: ['mermaid'],
  repository: {},
  patterns: [
    {
      name: 'markup.fenced_code.block.markdown',
      // An opening fence of backticks or tildes with the `mermaid` language, to the closing
      // fence of the same kind and at least the same length.
      begin: '(^|\\G)(\\s*)(`{3,}|~{3,})\\s*(?i:(mermaid)(\\s+[^`~]*)?$)',
      beginCaptures: {
        3: { name: FENCE },
        4: { name: 'fenced_code.block.language.markdown' },
        5: { name: 'fenced_code.block.language.attributes.markdown' },
      },
      end: '(^|\\G)(\\2|\\s{0,3})(\\3)\\s*$',
      endCaptures: { 3: { name: FENCE } },
      patterns: [
        {
          begin: '(^|\\G)(\\s*)(.*)',
          while: '(^|\\G)(?!\\s*([`~]{3,})\\s*$)',
          contentName: 'meta.embedded.block.mermaid',
          // The scope name of the kit's Mermaid grammar.
          patterns: [{ include: 'markdown.mermaid.codeblock' }],
        },
      ],
    },
  ],
};
