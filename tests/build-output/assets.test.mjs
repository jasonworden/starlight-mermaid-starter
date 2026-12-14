import { describe, expect, it } from 'vitest';
import { neutral } from 'astro-mermaid-kit/palettes';
import { builtPages, count, linkedCss, readBuilt } from './helpers.mjs';

describe('kit stylesheet and palette', () => {
  const css = linkedCss(readBuilt('gallery/index.html'));

  it('ships the kit stylesheet', () => {
    expect(css).toMatch(/pre\.mermaid\{[^}]*\}/);
    expect(css).toMatch(/\.mermaid-caption\{[^}]*color:var\(--mermaid-line\)/);
    // mermaid-lightbox's rules are inlined in the kit's stylesheet.
    expect(css).toMatch(/\.mermaid-lightbox/);
  });

  it("writes the neutral palette's light values on :root", () => {
    expect(css).toMatch(new RegExp(`:root\\{[^}]*--mermaid-node:${neutral.light.node}[;}]`, 'i'));
  });

  it("writes the dark values under Starlight's dark theme selector", () => {
    expect(css).toMatch(
      new RegExp(
        `html\\[data-theme=["']?dark["']?\\]\\{[^}]*--mermaid-node:${neutral.dark.node}[;}]`,
        'i',
      ),
    );
  });
});

// The kit's small runtime script is on every page, and it imports Mermaid only when it finds a
// diagram. A page without one must not ask for Mermaid or the lightbox itself.
describe.each(['deploying/index.html', '404.html'])('%s, a page without a diagram', (page) => {
  const html = readBuilt(page);

  it('has no diagram markup', () => {
    expect(count(html, /<pre class="mermaid"/g)).toBe(0);
    expect(count(html, /mermaid-figure|mermaid-enlarge|mermaid-source|mermaid-caption/g)).toBe(0);
  });

  it('loads no Mermaid or lightbox chunk', () => {
    const requests = [
      ...[...html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"/g)].map(([, src]) => src),
      ...[...html.matchAll(/<link\b[^>]*\srel="modulepreload"[^>]*\shref="([^"]+)"/g)].map(
        ([, href]) => href,
      ),
    ];
    expect(requests.length).toBeGreaterThan(0);
    expect(requests.filter((url) => /mermaid|lightbox|elk|cytoscape|katex/i.test(url))).toEqual([]);
  });
});

it('builds every page', () => {
  expect(builtPages()).toEqual([
    '404.html',
    'customizing/index.html',
    'deploying/index.html',
    'gallery/index.html',
    'getting-started/index.html',
    'index.html',
    'writing-diagrams/index.html',
  ]);
});
