import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { join } from 'node:path';
import sharp from 'sharp';
import { portraitId, portraitWidths } from '../../data/member-portraits';

export const getStaticPaths = (async () => {
  const portraits = new Set<string>();
  for (const season of await getCollection('seasons')) {
    for (const department of season.data.departments ?? []) {
      for (const { image } of department.members) {
        if (image?.startsWith('/assets/members/')) portraits.add(image);
      }
    }
  }
  return [...portraits].flatMap(image => portraitWidths.map(width => ({
    params: { id: portraitId(image, width) },
    props: { image, width },
  })));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props: { image, width } }) => {
  const photo = await sharp(join('public', image))
    .rotate()
    .resize(width, width * 4 / 3, { fit: 'cover', position: 'north' })
    .webp({ quality: 92, smartSubsample: true })
    .toBuffer();
  return new Response(new Uint8Array(photo), { headers: { 'Content-Type': 'image/webp' } });
};
