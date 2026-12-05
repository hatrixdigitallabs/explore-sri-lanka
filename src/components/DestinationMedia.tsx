import type { Destination } from '../data/types';
import { photoSrc, photoSrcSet } from '../lib/photos';
import { SceneArt, type Variant } from './SceneArt';

export interface DestinationMediaProps {
  d: Destination;
  index?: number;
  label?: string;
  /** Rendered width hint for responsive images, e.g. "(max-width: 700px) 100vw, 33vw". */
  sizes?: string;
  /** Load immediately (above-the-fold heroes). */
  eager?: boolean;
}

/** Shows the destination's real photo if one exists, otherwise generated art. */
export function DestinationMedia({ d, index = 0, label, sizes = '(max-width: 700px) 100vw, 400px', eager }: DestinationMediaProps) {
  const photo = d.photos?.[index];
  if (photo) {
    return (
      <img
        src={photoSrc(photo, 960)}
        srcSet={photoSrcSet(photo)}
        sizes={sizes}
        alt={label ?? photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
      />
    );
  }
  return <SceneArt category={d.categories[0]} seed={d.id} variant={(index % 4) as Variant} label={label} />;
}
