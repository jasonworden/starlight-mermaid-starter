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

`site` in `astro.config.ts` is a placeholder, `https://example.com`. Set it to the address the site
is served from, such as `https://docs.example.org`. Starlight uses it for canonical links and the
sitemap, so a wrong value points search engines at the wrong address.

If the site is served from a subpath, such as `https://example.github.io/my-docs/`, also set
Astro's [`base`](https://docs.astro.build/en/reference/configuration-reference/#base) to that path
(`'/my-docs'`).

## Host guides

Astro keeps a guide for each common host, with its own settings and any workflow it needs:
[Deploy your Astro site](https://docs.astro.build/en/guides/deploy/).

## Before the first deploy

Run `pnpm verify`. It builds the site and runs the same checks as CI, so a deploy from a green
`main` serves a site whose diagrams have been drawn in a browser.
