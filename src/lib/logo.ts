// The wordmark's drawing: "Starlight Mermaid Starter" with each initial drawn as a small diagram
// (edges and nodes) and the rest of each word as text. SiteTitle.astro draws it in the header, in
// the `--logo-*` colours from src/styles/theme.css. To use your own logo, see "Logo and favicon"
// on the Customizing page.

/** One of the logo's three colours: the `--logo-*` variables in src/styles/theme.css. */
type LogoColor = 'pink' | 'green' | 'amber';

interface Shape {
  tag: 'path' | 'rect' | 'circle';
  attrs: Record<string, string | number>;
  stroke?: LogoColor;
  fill?: LogoColor;
}

/** A word of the wordmark: its initial as a drawing, then the rest as text. */
interface LogoWord {
  /** The drawing is 58 units tall for a 50-unit font, with the baseline 7 units above its bottom. */
  viewBox: string;
  shapes: Shape[];
  rest: string;
}

const edge = {
  fill: 'none',
  'stroke-width': 6.5,
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
};

/** The letter S as one edge, shared by "Starlight" and "Starter". */
const sCurve = 'M27 21C27 9 7 10 7 22 7 34 29 30 29 43 29 56 8 56 8 45';

export const LOGO_WORDS: LogoWord[] = [
  {
    // An S that ends in a star: the favicon's drawing.
    viewBox: '0 4 38 58',
    rest: 'tarlight',
    shapes: [
      { tag: 'path', stroke: 'pink', attrs: { ...edge, d: sCurve } },
      {
        tag: 'path',
        fill: 'amber',
        stroke: 'amber',
        attrs: {
          d: 'M27 8 29.5 15.5 37 18 29.5 20.5 27 28 24.5 20.5 17 18 24.5 15.5Z',
          'stroke-width': 2,
          'stroke-linejoin': 'round',
        },
      },
      { tag: 'rect', fill: 'green', attrs: { x: 1.5, y: 39, width: 13, height: 12, rx: 3.5 } },
    ],
  },
  {
    viewBox: '158 4 53 58',
    rest: 'ermaid',
    shapes: [
      { tag: 'path', stroke: 'green', attrs: { ...edge, d: 'M166 52 172 16 184 38' } },
      { tag: 'path', stroke: 'amber', attrs: { ...edge, d: 'M184 38 196 16 201.5 48' } },
      {
        tag: 'path',
        fill: 'amber',
        stroke: 'amber',
        attrs: { d: 'M202 59 195 46H209Z', 'stroke-width': 2, 'stroke-linejoin': 'round' },
      },
      { tag: 'circle', fill: 'amber', attrs: { cx: 166, cy: 52, r: 6.5 } },
      {
        tag: 'path',
        fill: 'pink',
        stroke: 'pink',
        attrs: {
          d: 'M184 31 191 38 184 45 177 38Z',
          'stroke-width': 2.5,
          'stroke-linejoin': 'round',
        },
      },
    ],
  },
  {
    viewBox: '0 4 36 58',
    rest: 'tarter',
    shapes: [
      { tag: 'path', stroke: 'green', attrs: { ...edge, d: sCurve } },
      { tag: 'circle', fill: 'pink', attrs: { cx: 27, cy: 21, r: 6.5 } },
      {
        tag: 'path',
        fill: 'amber',
        stroke: 'amber',
        attrs: {
          d: 'M8 38 15 45 8 52 1 45Z',
          'stroke-width': 2.5,
          'stroke-linejoin': 'round',
        },
      },
    ],
  },
];
