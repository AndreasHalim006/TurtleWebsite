import type { APIRoute } from 'astro';
import { isPreview, production } from '../config/seo';

export const GET: APIRoute = ({ site }) => {
  const pages = isPreview(site) ? [] : ['', 'about/', 'subteams/', 'team/', 'cars/', 'sponsors/', 'analytics-privacy/'];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(path => `  <url><loc>${production}/${path}</loc></url>`).join('\n')}
</urlset>`);
};
