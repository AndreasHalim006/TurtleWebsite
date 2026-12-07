import garage from './garage.json';

type Img = { default: ImageMetadata };

const mainImages = import.meta.glob<Img>('/src/images/*.{jpeg,jpg,png}', { eager: true });
const galleryImages = import.meta.glob<Img>('/src/images/garage/gallery/*.{jpeg,jpg,png,webp,gif}', { eager: true });

export interface Figure {
  label: string;
  value: string;
  unit: string;
}

export interface Car {
  id: string;
  generation: number;
  name: string;
  years: string;
  startYear: string;
  description: string;
  image?: ImageMetadata;
  featureImage?: ImageMetadata;
  specs: string[];
  gallery: ImageMetadata[];
  figures: Figure[];
}

const pick = (specs: string[], re: RegExp): string | null => {
  for (const s of specs) {
    const m = s.match(re);
    if (m) return m[1].replace(',', '.');
  }
  return null;
};

const buildFigures = (specs: string[], motorCount: number): Figure[] => {
  const defs: Array<[string, RegExp, string]> = [
    ['Weight', /(\d+(?:[.,]\d+)?)\s*kg/i, 'kg'],
    ['Motor power', /(\d+(?:[.,]\d+)?)\s*kW(?!h)/i, 'kW'],
    ['Accumulator', /(\d+(?:[.,]\d+)?)\s*kWh/i, 'kWh'],
    ['Top speed', /(\d+(?:[.,]\d+)?)\s*km\/h/i, 'km/h'],
  ];
  return defs.flatMap(([label, re, unit]) => {
    const value = pick(specs, re);
    if (value === null || Number(value) === 0) return [];
    return [{ label, unit, value: label === 'Motor power' ? `${motorCount} × ${value}` : value }];
  });
};

export const cars: Car[] = (garage as any[]).map((c) => {
  const mainKey = `/src/images/${c.image}`;
  const gallery = (c.gallery as string[])
    .map((g) => galleryImages[`/src/images/garage/gallery/${g}`]?.default)
    .filter((x): x is ImageMetadata => Boolean(x));
  return {
    id: c.id,
    generation: c.generation,
    name: c.name,
    years: c.years,
    startYear: String(c.years).slice(0, 4),
    description: c.description,
    image: gallery[0] ?? mainImages[mainKey]?.default,
    featureImage: galleryImages[`/src/images/garage/gallery/${c.featureImage}`]?.default,
    specs: c.specs,
    gallery,
    figures: buildFigures(c.specs, c.id === 'rhea' ? 4 : 2),
  };
});

/** Oldest first, for the timeline. */
export const carsChronological = [...cars].reverse();
