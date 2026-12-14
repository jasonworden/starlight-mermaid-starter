---
title: Customizing
description: Change the diagram palette, caption wording and asset injection, and turn on build-time validation.
---

The template uses astro-mermaid-kit at its defaults: `mermaidKit()` with no options, in
`astro.config.ts`. Each section below names the option to change and links to the
[kit's README][readme], which lists every value.

## Palette

Diagrams use the kit's `neutral` palette: cool grey surfaces with one indigo accent, in a light and
a dark version. Starlight's theme switch picks the version. The other preset is `rose-teal`:

```ts
mermaidKit({ palette: "rose-teal" });
```

To change some colours and keep the rest, override roles per mode with `definePalette()`:

```ts
import { definePalette } from "astro-mermaid-kit/palettes";

const palette = definePalette({
  preset: "neutral",
  light: { accent: "#2563eb" },
  dark: { accent: "#60a5fa" },
});

mermaidKit({ palette });
```

Colours must be six-digit hex. Keep each mode's `page` role equal to Starlight's page background in
that mode if you change it. The kit also writes the palette as CSS custom properties, such as
`--mermaid-accent`, for your own CSS. See [Palettes][palettes].

## Caption wording

Each caption names the diagram type: "A flowchart in Mermaid". Pass an object as `captions` to
reword a type or to drop " in Mermaid":

```ts
mermaidKit({
  captions: {
    mermaidLink: false,
    types: { kanban: { label: "task board", before: "task ", after: "" } },
  },
});
```

`captions: false` removes them. The wording is per diagram type for the whole site, never per
diagram. See [Caption wording][captions].

## Injected assets

By default the kit adds three things to every page: its stylesheet, the palette's custom
properties and a small browser script. Mermaid and the lightbox load only on pages with a diagram.
The `inject` option turns any of the three off, for example to import the stylesheet into a CSS
cascade layer of your own:

```ts
mermaidKit({ inject: { styles: false } });
```

See [Where the assets go][inject].

## Icon packs and feed behaviour

Two newer options are not used here. `iconPacks` registers Iconify icon sets for architecture
diagrams and flowchart icon shapes. `feed.onUnavailable` (`'source'` or `'error'`) sets what a build
does when it cannot render the images for an RSS feed: fall back to the diagram's source, or fail.
See the [kit's README][readme] for both.

## Validation

`pnpm lint:markdown` already fails on a diagram that does not parse. The build can check each
fence as well. It is off by default, because the linter covers the same ground earlier. To turn it
on, install the checker:

```bash
pnpm add -D @mermaid-lint/core
```

Then change one line in `astro.config.ts`:

```ts
mermaidKit({ validate: 'mermaid-lint' }),
```

A fence that fails stays an ordinary code block, and the build logs a warning with the file and
line. `validate: { onInvalid: 'error' }` fails the build instead. See [Validation][validation].

[readme]: https://github.com/jasonworden/astro-mermaid-kit/blob/main/packages/astro-mermaid-kit/README.md
[palettes]: https://github.com/jasonworden/astro-mermaid-kit/blob/main/packages/astro-mermaid-kit/README.md#palettes
[captions]: https://github.com/jasonworden/astro-mermaid-kit/blob/main/packages/astro-mermaid-kit/README.md#caption-wording
[inject]: https://github.com/jasonworden/astro-mermaid-kit/blob/main/packages/astro-mermaid-kit/README.md#where-the-assets-go
[validation]: https://github.com/jasonworden/astro-mermaid-kit/blob/main/packages/astro-mermaid-kit/README.md#validation
