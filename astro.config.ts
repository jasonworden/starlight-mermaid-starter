import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import mermaidKit from 'astro-mermaid-kit';
import { mermaidGrammar } from 'astro-mermaid-kit/grammar';
import starlightLlmsTxt from 'starlight-llms-txt';

// https://astro.build/config
export default defineConfig({
  // The template's live demo. Change it to the address your site is served from. See the Deploying
  // page.
  site: 'https://starlight-starter.merfolkjs.com',
  integrations: [
    // Turns every `mermaid` fence into a captioned figure, drawn in the browser in the light or
    // dark palette, with Enlarge and source buttons. Its defaults follow Starlight's theme switch.
    mermaidKit(),
    starlight({
      title: 'Starlight Mermaid Starter',
      // Highlights Mermaid source, in the diagrams' source view and in `mermaid` code blocks.
      expressiveCode: { shiki: { langs: [mermaidGrammar] } },
      plugins: [
        // Writes /llms.txt, /llms-full.txt and /llms-small.txt for AI tools, with links built from
        // `site`.
        starlightLlmsTxt({
          description:
            'A Starlight documentation starter where a `mermaid` code fence becomes a captioned diagram in the current theme.',
          customSelectors: {
            all: [
              // Each diagram is in the page twice: drawn from `pre.mermaid`, and as highlighted
              // source in the hidden source view. Keep the source view, which comes out as a
              // `mermaid` fence. Keep the selector unnested: the plugin checks each element
              // without its parents, so `.mermaid-figure > pre.mermaid` fails the build.
              'pre.mermaid',
              // The "Section titled" link beside each heading.
              '.sl-anchor-link',
            ],
          },
        }),
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/jasonworden/starlight-mermaid-starter',
        },
      ],
      sidebar: [
        {
          label: 'Guides',
          items: ['getting-started', 'writing-diagrams', 'customizing', 'deploying'],
        },
        'gallery',
      ],
    }),
  ],
});
