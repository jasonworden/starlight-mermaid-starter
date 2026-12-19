// Draws the favicon set from public/favicon.svg: favicon.ico (16, 32 and 48px), the
// apple-touch icon, and the 192 and 512px icons that site.webmanifest lists. Run `pnpm icons`
// after replacing public/favicon.svg. The sizes follow merfolk-js/brand's favicon set.
import { readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

const pub = new URL('../public/', import.meta.url);
const svg = readFileSync(new URL('favicon.svg', pub), 'utf8');
const [, viewBox = '0 0 64 64', inner = ''] =
  /<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/.exec(svg) ?? [];
const [x, y, side] = viewBox.split(/\s+/).map(Number);

/** Renders an SVG string to a square PNG `size` pixels wide. */
const png = (source, size) =>
  new Resvg(source, { fitTo: { mode: 'width', value: size } }).render().asPng();

/**
 * The icon on a white square, taking `share` of its side: for the home screens and launchers that
 * draw their own shape over an icon, and fill a transparent one with black.
 */
const tile = (share) => {
  const offset = (side * (1 - share)) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
<rect x="${x}" y="${y}" width="${side}" height="${side}" fill="#ffffff"/>
<g transform="translate(${x + offset} ${y + offset}) scale(${share}) translate(${-x} ${-y})">${inner}</g>
</svg>`;
};

/** Packs PNG images into one .ico file, each stored as it is, which current browsers all read. */
function ico(sizes) {
  const images = sizes.map((size) => ({ size, data: png(svg, size) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)]);
}

const files = {
  'favicon.ico': ico([16, 32, 48]),
  'apple-touch-icon.png': png(tile(0.72), 180),
  'icon-192.png': png(svg, 192),
  'icon-512.png': png(svg, 512),
  'icon-512-maskable.png': png(tile(0.6), 512),
};
for (const [file, data] of Object.entries(files)) writeFileSync(new URL(file, pub), data);
console.log(`Wrote ${Object.keys(files).join(', ')} to public/`);
