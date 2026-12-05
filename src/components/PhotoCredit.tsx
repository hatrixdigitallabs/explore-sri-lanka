import type { Photo } from '../data/types';
import { creditLine } from '../lib/photos';

/** Attribution required by CC BY / CC BY-SA: author, licence and a link to the source. */
export function PhotoCredit({ photo, className = 'photo-credit' }: { photo: Photo; className?: string }) {
  const text = creditLine(photo);
  if (!text) return null;
  return (
    <small className={className}>
      {photo.sourceUrl ? (
        <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">
          {text} · Wikimedia Commons
        </a>
      ) : (
        text
      )}
    </small>
  );
}
