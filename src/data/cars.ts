import garage from './garage.json';
import fsgManifest from './fsg-media-manifest.json';

type Img = { default: ImageMetadata };

const mainImages = import.meta.glob<Img>('/src/images/*.{jpeg,jpg,png}', { eager: true });
const galleryImages = import.meta.glob<Img>('/src/images/garage/gallery/*.{jpeg,jpg,png,webp,gif}', { eager: true });
const fsgImages = import.meta.glob<Img>('/src/images/fsg26/*.jpg', { eager: true });
const photoCredits = new Map(fsgManifest.images.flatMap((record) => {
  const image = fsgImages[`/${record.localPath}`]?.default;
  return image ? [[image.src, record.credit] as const] : [];
}));

export const getCarPhotoCredit = (image: ImageMetadata) => photoCredits.get(image.src);

export interface Figure {
  label: string;
  value: string;
  unit: string;
}

export interface Car {
  id: string;
  generation: number;
  presentation: 'drawing' | 'teaser';
  name: string;
  years: string;
  startYear: string;
  description: string;
  image?: ImageMetadata;
  featureImage?: ImageMetadata;
  featuredSpec?: string;
  specs: string[];
  gallery: ImageMetadata[];
  figures: Figure[];
}

export const cars: Car[] = (garage as any[]).map((c) => {
  const mainKey = `/src/images/${c.image}`;
  const gallery = (c.gallery as string[])
    .map((g) => g.startsWith('fsg26/')
      ? fsgImages[`/src/images/${g}`]?.default
      : galleryImages[`/src/images/garage/gallery/${g}`]?.default)
    .filter((x): x is ImageMetadata => Boolean(x));
  return {
    id: c.id,
    generation: c.generation,
    presentation: c.presentation ?? 'drawing',
    name: c.name,
    years: c.years,
    startYear: String(c.years).slice(0, 4),
    description: c.description,
    image: gallery[0] ?? mainImages[mainKey]?.default,
    featureImage: galleryImages[`/src/images/garage/gallery/${c.featureImage}`]?.default,
    featuredSpec: c.featuredSpec,
    specs: c.specs,
    gallery,
    figures: c.figures ?? [],
  };
});

/** Oldest first, for the timeline. */
export const carsChronological = [...cars].reverse();
