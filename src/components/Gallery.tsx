import { useCallback, useEffect, useState } from 'react';
import type { Destination } from '../data/types';
import { useI18n } from '../i18n';
import { photoSrc } from '../lib/photos';
import { DestinationMedia } from './DestinationMedia';
import { PhotoCredit } from './PhotoCredit';

const SCENE_CAPTIONS = ['Daytime', 'Early morning', 'Sunset', 'Evening'];

export function Gallery({ d }: { d: Destination }) {
  const { t, lt } = useI18n();
  const count = d.photos?.length ? Math.min(d.photos.length, 4) : 4;
  const [open, setOpen] = useState<number | null>(null);
  const caption = (i: number) => d.photos?.[i]?.alt ?? `${lt(d.name)} — ${SCENE_CAPTIONS[i % 4]}`;

  const step = useCallback((delta: number) => setOpen((o) => (o == null ? o : (o + delta + count) % count)), [count]);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, step]);

  const openPhoto = open != null ? d.photos?.[open] : undefined;

  return (
    <>
      <div className="gallery">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} type="button" onClick={() => setOpen(i)} aria-label={caption(i)}>
            <DestinationMedia d={d} index={i} sizes={i === 0 ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 50vw, 25vw'} />
            <span className="cap">{d.photos?.[i] ? d.photos[i].alt : SCENE_CAPTIONS[i % 4]}</span>
          </button>
        ))}
      </div>
      {open != null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t('dest.gallery')} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            {openPhoto ? (
              <img src={photoSrc(openPhoto, 1920)} alt={openPhoto.alt} referrerPolicy="no-referrer" />
            ) : (
              <DestinationMedia d={d} index={open} label={caption(open)} />
            )}
            <figcaption>
              <div>
                {caption(open)} · {open + 1}/{count}
              </div>
              {openPhoto && <PhotoCredit photo={openPhoto} />}
            </figcaption>
          </figure>
          <button type="button" className="lb-btn lb-close" aria-label={t('common.close')} onClick={() => setOpen(null)}>
            ✕
          </button>
          <button
            type="button"
            className="lb-btn lb-prev"
            aria-label={t('common.previous')}
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="lb-btn lb-next"
            aria-label={t('common.next')}
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
