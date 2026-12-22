import { useState } from 'react';
import { useI18n } from '../i18n';

/** Shares the current page: the phone's share sheet where there is one, otherwise copies the link. */
export function ShareButton({ title, className = 'btn btn-ghost btn-sm' }: { title: string; className?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (e) {
        // Closing the share sheet is not a failure; anything else falls through to copying.
        if (e instanceof DOMException && e.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t('share.copy'), url);
    }
  };

  return (
    <button type="button" className={className} onClick={share}>
      <span aria-live="polite">{copied ? t('share.copied') : `🔗 ${t('share.button')}`}</span>
    </button>
  );
}
