import type { Photo } from '../data/types';

/** Wikimedia serves thumbnails at fixed widths; other URLs are returned unchanged. */
const WIKIMEDIA_WIDTHS = [500, 960, 1280, 1920] as const;
export type PhotoWidth = (typeof WIKIMEDIA_WIDTHS)[number];

export function photoSrc(photo: Photo, width: PhotoWidth): string {
  return /\/\d+px-/.test(photo.src) ? photo.src.replace(/\/\d+px-/, `/${width}px-`) : photo.src;
}

export function photoSrcSet(photo: Photo): string | undefined {
  if (!/\/\d+px-/.test(photo.src)) return undefined;
  return WIKIMEDIA_WIDTHS.map((w) => `${photoSrc(photo, w)} ${w}w`).join(', ');
}

export function creditLine(photo: Photo): string {
  return [photo.credit && `Photo: ${photo.credit}`, photo.license].filter(Boolean).join(' · ');
}
