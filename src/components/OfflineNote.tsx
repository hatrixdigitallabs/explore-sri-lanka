import { useSyncExternalStore } from 'react';
import { useI18n } from '../i18n';

function subscribe(cb: () => void) {
  window.addEventListener('online', cb);
  window.addEventListener('offline', cb);
  return () => {
    window.removeEventListener('online', cb);
    window.removeEventListener('offline', cb);
  };
}

/** Explains missing photos and maps while there is no connection. */
export function OfflineNote() {
  const { t } = useI18n();
  const online = useSyncExternalStore(subscribe, () => navigator.onLine);
  return (
    <div role="status" className="no-print">
      {!online && <p className="offline-note">{t('offline.note')}</p>}
    </div>
  );
}
