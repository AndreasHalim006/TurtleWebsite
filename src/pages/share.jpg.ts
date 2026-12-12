import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { resolve } from 'node:path';

const source = (name: string) => resolve('src/images', name);

export const GET: APIRoute = async () => {
  const logo = await sharp(source('Turtle_logo_svg.svg')).resize(450).png().toBuffer();
  const shade = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="fade" x2="0" y2="1">
      <stop stop-color="#06090d" stop-opacity=".94"/>
      <stop offset=".48" stop-color="#06090d" stop-opacity=".05"/>
      <stop offset="1" stop-color="#06090d" stop-opacity=".45"/>
    </linearGradient></defs>
    <rect width="1200" height="630" fill="url(#fade)"/>
    <rect x="64" y="185" width="92" height="6" fill="#9fff10"/>
  </svg>`);
  const jpeg = await sharp(source('garage/gallery/rhea-gallery-01.jpeg'))
    .resize(1200, 630)
    .composite([{ input: shade }, { input: logo, top: 42, left: 60 }])
    .jpeg({ quality: 90 }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
};
