# Security policy

## Supported versions

Only the `main` branch receives security fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Report it privately through
[GitHub private vulnerability reporting](https://github.com/jasonworden/starlight-mermaid-starter/security/advisories/new).

Include what you found, the steps to reproduce it and the commit you tested. You can expect an
acknowledgement within a few days. Fixes are published with a GitHub security advisory and a
changelog entry.

## Scope

This repository is a template. It ships no server and handles no secrets: the built site is static
HTML, CSS and JavaScript. Reports about the template's code, its dependencies' configuration or its
CI workflows are in scope. Vulnerabilities in Astro, Starlight, Mermaid, astro-mermaid-kit,
mermaid-lint or another dependency belong in that project; report them there. If a vulnerable
dependency version affects this template, Dependabot updates it.
