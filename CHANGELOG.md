# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Move to astro-mermaid-kit 0.2.0: the `<MermaidDiagram>` source view is now drawn by Expressive
  Code, matching the fences' frame, copy button and theme switching.
- Deploying and Writing diagrams say that turning off the lightbox or the source view leaves a
  diagram out of the `llms.txt` files.
- `site` is the live demo's address, `https://starlight-starter.merfolkjs.com`, in place of the
  `https://example.com` placeholder.
- Deploying has a Choosing a setup section: require the `ci` check on `main` before a host builds
  from Git, or deploy from GitHub Actions after `ci` on a private repository on GitHub Free.

### Added

- A live demo at <https://starlight-starter.merfolkjs.com>, built from `main` by Cloudflare Pages' Git
  integration. The template still carries no deploy workflow or host configuration.
- Starlight 0.43 documentation starter on Astro 7, with Mermaid diagrams drawn by
  astro-mermaid-kit 0.1 at its defaults: the `neutral` palette, captions, the Enlarge dialog and
  the source view, following Starlight's theme switch. The kit's Mermaid grammar is registered with
  Expressive Code.
- Pages: home, Getting started, Writing diagrams (with a `<MermaidDiagram>` example in MDX),
  Customizing, a diagram gallery of 26 diagram types, and Deploying. `site` is a placeholder.
- Mermaid validation in markdownlint with `@mermaid-lint/markdownlint`, and diagram formatting in
  Prettier with `@mermaid-lint/prettier-plugin`. The kit's build-time validation is off, with the
  steps to turn it on in Customizing.
- Type-aware ESLint, `astro check`, typos, knip, build-output tests against `dist/`, Playwright
  smoke tests in Chromium, and a `pnpm verify` script that runs them all.
- GitHub Actions CI with a single required `ci` check, CodeQL, Dependabot, a Husky pre-commit hook
  with lint-staged, and issue and pull request templates.
- README, contributor and agent docs, security policy and code of conduct.
- `/llms.txt`, `/llms-full.txt` and `/llms-small.txt` for AI tools, written by starlight-llms-txt.
  Each diagram comes out once, as its `mermaid` source, and heading anchor links are left out.

[Unreleased]: https://github.com/jasonworden/starlight-mermaid-starter/commits/main
