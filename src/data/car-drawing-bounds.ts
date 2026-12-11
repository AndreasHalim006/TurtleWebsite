import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import garage from './garage.json';

// Read pixels only. Cropping and paper removal happen in the display layer;
// the gallery/lightbox continue to use the untouched original assets.
export async function getCarDrawingBounds() {
  const records = await Promise.all(garage.filter((car) => car.presentation !== 'teaser').map(async (car) => {
    const candidates = car.gallery
      .filter((name) => /\.(jpeg|jpg|png|webp|gif)$/.test(name))
      .map((name) => resolve('src/images/garage/gallery', name));
    candidates.push(resolve('src/images', car.image));
    const source = candidates.find(existsSync);
    if (!source) throw new Error(`Missing drawing source for ${car.name}`);
    const { data, info } = await sharp(source, { animated: false })
      .rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width, height, channels } = info;
    const luminance = (x: number, y: number) => {
      const offset = (y * width + x) * channels;
      const alpha = data[offset + 3] / 255;
      const light = .2126 * data[offset] + .7152 * data[offset + 1] + .0722 * data[offset + 2];
      return light * alpha + 255 * (1 - alpha);
    };
    const corners = [luminance(0, 0), luminance(width - 1, 0), luminance(0, height - 1), luminance(width - 1, height - 1)].sort((a, b) => a - b);
    const background = (corners[1] + corners[2]) / 2;
    const threshold = background - 18;
    let left = width, top = height, right = -1, bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (luminance(x, y) < threshold) {
          left = Math.min(left, x); right = Math.max(right, x);
          top = Math.min(top, y); bottom = Math.max(bottom, y);
        }
      }
    }
    if (right < left) throw new Error(`No visible artwork found for ${car.name}`);
    // Animation can change the visible silhouette between frames.
    if (source.endsWith('.gif')) { left = 0; top = 0; right = width - 1; bottom = height - 1; }
    const padding = Math.ceil((right - left + 1) * .015);
    left = Math.max(0, left - padding); right = Math.min(width - 1, right + padding);
    top = Math.max(0, top - padding);
    // No bottom padding: the visible silhouette meets the same baseline for every car.
    const cropWidth = right - left + 1;
    const cropHeight = bottom - top + 1;
    return [car.id, {
      sourceWidth: width, sourceHeight: height,
      left, top, width: cropWidth, height: cropHeight,
      // Background alpha threshold; the displayed drawing keeps its original RGB values.
      alphaIntercept: -4 * (1 - threshold / 255),
      sizes: `(max-width: 1024px) ${(90 * width / cropWidth).toFixed(2)}vw, ${(45 * width / cropWidth).toFixed(2)}vw`,
      style: `--drawing-ratio:${cropWidth / cropHeight};--drawing-left:${-100 * left / cropWidth}%;--drawing-top:${-100 * top / cropHeight}%;--drawing-width:${100 * width / cropWidth}%;--drawing-height:${100 * height / cropHeight}%;--drawing-filter:url(#drawing-paper-${car.id});`,
    }] as const;
  }));
  return Object.fromEntries(records);
}
