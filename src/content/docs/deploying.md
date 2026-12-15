---
title: Deploying
description: Build the site to static files, set its address, and publish the dist folder on any static host.
---

The template has no deploy workflow and no host configuration. Pick a host when you are ready;
this page covers what every host needs.

## Build output

`pnpm build` writes a static site to `dist/`: HTML, CSS, JavaScript and the search index. Any
static host can serve it. Most hosts that build from Git ask for three settings:

| Setting          | Value                            |
| ---------------- | -------------------------------- |
| Install command  | `pnpm install --frozen-lockfile` |
| Build command    | `pnpm build`                     |
| Output directory | `dist`                           |

Use the Node version in `.node-version`.

## Set `site`

`site` in `astro.config.ts` is the template's demo address, `https://starlight.merfolkjs.com`. Set it
to the address your site is served from, such as `https://docs.example.org`. Starlight uses it for canonical links and the
sitemap, and the `llms.txt` files link to their siblings with it, so a wrong value points search
engines and AI tools at the wrong address.

If the site is served from a subpath, such as `https://example.github.io/my-docs/`, also set
Astro's [`base`](https://docs.astro.build/en/reference/configuration-reference/#base) to that path
(`'/my-docs'`).

## Files for AI tools

The build also writes three plain-text files for language models, following the
[llms.txt](https://llmstxt.org/) convention:

- `/llms.txt`: the site's title and description, with links to the other two.
- `/llms-full.txt`: every page as Markdown, each diagram as its `mermaid` source.
- `/llms-small.txt`: the same, without notes, tips and `<details>`, for small context windows.

[starlight-llms-txt](https://delucis.github.io/starlight-llms-txt/) writes them. Change the
description it uses with the `description` option in `astro.config.ts`.

Each diagram is in the page twice: `pre.mermaid`, which the browser draws, and the hidden source
view. `customSelectors` in `astro.config.ts` leaves out `pre.mermaid`, so the source view is the copy
that reaches the files. A diagram with no source view is left out of them: `lightbox: false` or
`sourceView: false` in `mermaidKit()` does that to every diagram, and `lightbox={false}` or
`sourceView={false}` on a `<MermaidDiagram>` to that one.

## Host guides

Astro keeps a guide for each common host, with its own settings and any workflow it needs:
[Deploy your Astro site](https://docs.astro.build/en/guides/deploy/).

## Before the first deploy

Run `pnpm verify`. It builds the site and runs the same checks as CI, so a deploy from a green
`main` serves a site whose diagrams have been drawn in a browser.
