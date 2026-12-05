import type { Destination } from '../data/types';
import { SceneArt, type Variant } from './SceneArt';

/** Shows the destination's real photo if one exists, otherwise generated art. */
export function DestinationMedia({ d, index = 0, label }: { d: Destination; index?: number; label?: string }) {
  const photo = d.photos?.[index];
  if (photo) return <img src={photo.src} alt={photo.alt} loading="lazy" />;
  return <SceneArt category={d.categories[0]} seed={d.id} variant={(index % 4) as Variant} label={label} />;
}
