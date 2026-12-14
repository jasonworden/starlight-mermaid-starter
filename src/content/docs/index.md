---
title: Starlight Mermaid Starter
description: A Starlight documentation starter where a mermaid code fence becomes a captioned, zoomable diagram that follows the light and dark theme.
template: splash
hero:
  tagline: Starlight documentation with Mermaid diagrams. Write a mermaid fence; the reader gets a captioned diagram in the current theme, with an enlarged view and its source.
  actions:
    - text: Get started
      link: getting-started/
      icon: right-arrow
    - text: See the gallery
      link: gallery/
      variant: minimal
---

## What you get

This site is built from the template. Every diagram on it is a plain `mermaid` fence in a Markdown
file:

```mermaid
flowchart LR
    Fence["mermaid fence"] --> Lint["markdownlint and Prettier check it"]
    Lint --> Build["the build makes a figure and a caption"]
    Build --> Draw["the browser draws it in the current theme"]
```

- [astro-mermaid-kit](https://github.com/jasonworden/astro-mermaid-kit) draws the diagrams. It is
  one line in `astro.config.ts`, at its defaults.
- Starlight's theme switch drives the diagrams' light and dark colours.
- Each diagram has a caption, an Enlarge button and a button that shows its source.
- `pnpm lint:markdown` fails on a diagram with a syntax error, and `pnpm format` lays out diagram
  source.
- Build-output tests and browser smoke tests check the figures, and CI runs them on every pull
  request.

Read [Getting started](getting-started/) to make a site from it, [Writing diagrams](writing-diagrams/)
to add your own, or open the [diagram gallery](gallery/) to see every diagram type.
