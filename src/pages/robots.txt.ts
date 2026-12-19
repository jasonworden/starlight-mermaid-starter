import type { APIRoute } from 'astro';

// Lets every crawler in and points it at the sitemap Starlight builds, from `site` in
// astro.config.ts. Crawlers only read robots.txt at the root of a domain, so under a `base`
// subpath this file is ignored.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-index.xml`, site)
    .href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
