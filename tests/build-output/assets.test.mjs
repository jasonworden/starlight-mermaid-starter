import { describe, expect, it } from 'vitest';
import { roseTeal } from '@merfolk-js/astro-mermaid-kit/palettes';
import { builtPages, count, linkedCss, readBuilt } from './helpers.mjs';

describe('kit stylesheet and palette', () => {
  const css = linkedCss(readBuilt('gallery/index.html'));

  it('ships the kit stylesheet', () => {
    expect(css).toMatch(/pre\.mermaid\{[^}]*\}/);
    expect(css).toMatch(/\.mermaid-caption\{[^}]*color:var\(--mermaid-line\)/);
    // mermaid-lightbox's rules are inlined in the kit's stylesheet.
    expect(css).toMatch(/\.mermaid-lightbox/);
  });

  it("writes the rose-teal palette's light values on :root", () => {
    expect(css).toMatch(new RegExp(`:root\\{[^}]*--mermaid-node:${roseTeal.light.node}[;}]`, 'i'));
  });

  it("writes the dark values under Starlight's dark theme selector", () => {
    expect(css).toMatch(
      new RegExp(
        `html\\[data-theme=["']?dark["']?\\]\\{[^}]*--mermaid-node:${roseTeal.dark.node}[;}]`,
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
    'ai-tools/index.html',
    'customizing/index.html',
    'deploying/index.html',
    'gallery/index.html',
    'getting-started/index.html',
    'index.html',
    'writing-diagrams/index.html',
  ]);
});

describe('the site theme', () => {
  const html = readBuilt('index.html');

  it('draws the wordmark in the header of every page', () => {
    for (const page of builtPages()) {
      expect(count(readBuilt(page), /<a [^>]*class="site-title[^"]*"/g), page).toBe(1);
    }
    expect(html).toMatch(/<span class="sr-only"[^>]*>Starlight Mermaid Starter<\/span>/);
  });

  it('puts the one-button theme switch and the credits footer on every page', () => {
    for (const page of builtPages()) {
      const built = readBuilt(page);
      // In the header, and again in the mobile menu on a page that has a sidebar.
      expect(count(built, /<theme-toggle[ >]/g), page).toBeGreaterThanOrEqual(1);
      expect(count(built, /<starlight-theme-select/g), page).toBe(0);
      const footer = /<div class="site-footer[^"]*"[^>]*>(.*?)<\/div>/s.exec(built)?.[1] ?? '';
      const credits = [...footer.matchAll(/<a href="(https:\/\/[^"]+)"[^>]*>([^<]+)<\/a>/g)].map(
        ([, , name]) => name,
      );
      expect(credits, page).toEqual([
        'Astro',
        'Starlight',
        'Mermaid',
        'mermaid-lint',
        'astro-mermaid-kit',
        'mermaid-lightbox',
      ]);
    }
  });

  it("draws the home page's own hero, with the heading's two decorated words", () => {
    expect(count(html, /<h1 /g)).toBe(1);
    expect(html).toMatch(/<h1 [^>]*>[^<]*<span class="accent">linted<\/span>/);
    expect(html).toMatch(/<span class="zoom">zoomable<\/span>/);
  });

  it("sets the dark diagram page colour to the theme's dark page colour", () => {
    const css = linkedCss(html);
    const page = /--sl-color-black:\s*(#[0-9a-f]{6})/i.exec(css)?.[1];
    expect(page).toBeDefined();
    expect(css).toMatch(
      new RegExp(`html\\[data-theme=["']?dark["']?\\]\\{[^}]*--mermaid-page:${page}[;}]`, 'i'),
    );
  });
});
