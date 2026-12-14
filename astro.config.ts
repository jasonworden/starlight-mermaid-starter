import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import mermaidKit from 'astro-mermaid-kit';
import { mermaidGrammar } from 'astro-mermaid-kit/grammar';

// https://astro.build/config
export default defineConfig({
  // A placeholder: change it to the address your site is served from. See the Deploying page.
  site: 'https://example.com',
  integrations: [
    // Turns every `mermaid` fence into a captioned figure, drawn in the browser in the light or
    // dark palette, with Enlarge and source buttons. Its defaults follow Starlight's theme switch.
    mermaidKit(),
    starlight({
      title: 'Starlight Mermaid Starter',
      // Highlights Mermaid source, in the diagrams' source view and in `mermaid` code blocks.
      expressiveCode: { shiki: { langs: [mermaidGrammar] } },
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
