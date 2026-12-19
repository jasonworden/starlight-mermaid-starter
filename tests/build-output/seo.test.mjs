import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { builtPages, readBuilt } from './helpers.mjs';

const SITE = 'https://starlight-starter.merfolkjs.com';
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));

describe('link previews', () => {
  it('ships a 1200x630 share card', () => {
    const card = fs.readFileSync(path.join(dist, 'og-card.png'));
    // A PNG's IHDR holds its width and height at bytes 16 and 20.
    expect([card.readUInt32BE(16), card.readUInt32BE(20)]).toEqual([1200, 630]);
  });

  it('links the card, with its size and alt text, from every page', () => {
    const missing = builtPages().filter((page) => {
      const html = readBuilt(page);
      return !(
        html.includes(`<meta property="og:image" content="${SITE}/og-card.png"`) &&
        html.includes('<meta property="og:image:width" content="1200"') &&
        html.includes('<meta property="og:image:height" content="630"') &&
        html.includes('<meta property="og:image:alt" content="')
      );
    });
    expect(missing).toEqual([]);
  });
});

describe('search engines', () => {
  it('gives the home page a title that does not repeat the site name', () => {
    expect(readBuilt('index.html')).toContain(
      '<title>Starlight Mermaid Starter: linted, zoomable Mermaid diagrams</title>',
    );
  });

  it('keeps the 404 page out of the index, with no canonical address', () => {
    const html = readBuilt('404.html');
    expect(html).toContain('<meta name="robots" content="noindex, follow"');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('property="og:url"');
  });

  it('marks no other page noindex', () => {
    const noindexed = builtPages().filter((page) => readBuilt(page).includes('name="robots"'));
    expect(noindexed).toEqual(['404.html']);
  });

  it("allows every crawler in robots.txt and names the sitemap's absolute address", () => {
    const robots = readBuilt('robots.txt');
    expect(robots).toMatch(/^User-agent: \*$/m);
    expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
    expect(robots).toMatch(new RegExp(`^Sitemap: ${SITE}/sitemap-index\\.xml$`, 'm'));
  });
});
