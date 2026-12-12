import type { APIRoute } from 'astro';
import { isPreview, production } from '../config/seo';

export const GET: APIRoute = ({ site }) => new Response(
  'User-agent: *\nAllow: /\n' + (isPreview(site) ? '' : `Sitemap: ${production}/sitemap.xml\n`)
);
