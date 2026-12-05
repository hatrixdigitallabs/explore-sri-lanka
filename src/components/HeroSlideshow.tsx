import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Destination, Photo } from '../data/types';
import { useI18n } from '../i18n';
import { photoSrc, photoSrcSet } from '../lib/photos';
import { prefersReducedMotion } from '../lib/motion';
import { PhotoCredit } from './PhotoCredit';

export interface Slide {
  d: Destination;
  photo: Photo;
}

const INTERVAL = 7000;

/** Full-bleed cross-fading photo slideshow with a slow Ken Burns zoom. */
export function HeroSlideshow({ slides }: { slides: Slide[] }) {
  const { t, lt } = useI18n();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion() || slides.length < 2) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [i, paused, slides.length]);

  const cur = slides[i];
  return (
    <>
      <div className="hero-slides" aria-hidden>
        {slides.map((s, n) => (
          <div key={s.photo.src} className={`hero-slide${n === i ? ' is-active' : ''}`}>
            {/* First slide loads eagerly; others only once they are next up. */}
            {(n === i || n === (i + 1) % slides.length || n < i) && (
              <img
                src={photoSrc(s.photo, 1920)}
                srcSet={photoSrcSet(s.photo)}
                sizes="100vw"
                alt=""
                loading={n === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        ))}
      </div>
      <div className="hero-shade" aria-hidden />

      <div
        className="hero-now glass"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="hero-now-text" key={cur.photo.src}>
          <span className="hero-now-label">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
              <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="currentColor" />
              <circle cx="12" cy="10" r="2.6" fill="#0a2e2b" />
            </svg>
            {lt(cur.d.name)}
          </span>
          <span className="hero-now-caption">{cur.photo.alt}</span>
        </div>
        <Link to={`/destinations/${cur.d.id}`} className="hero-now-go" aria-label={`${t('map.view')}: ${lt(cur.d.name)}`}>
          →
        </Link>
        <div className="hero-dots" role="tablist" aria-label="Slides">
          {slides.map((s, n) => (
            <button
              key={s.photo.src}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={lt(s.d.name)}
              className={n === i ? 'is-active' : ''}
              onClick={() => setI(n)}
            >
              <i style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
            </button>
          ))}
        </div>
      </div>
      <PhotoCredit photo={cur.photo} className="photo-credit hero-credit" />
    </>
  );
}
