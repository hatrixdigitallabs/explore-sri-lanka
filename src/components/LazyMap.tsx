import { lazy, Suspense } from 'react';
import type { MapViewProps } from './MapView';
import { useI18n } from '../i18n';

// Leaflet is ~150 KB; load it only on screens that show a map.
const MapView = lazy(() => import('./MapView'));

export function LazyMap(props: MapViewProps) {
  const { t } = useI18n();
  return (
    <Suspense fallback={<div className={`map-wrap ${props.className ?? ''} empty`}>{t('common.loading')}</div>}>
      <MapView {...props} />
    </Suspense>
  );
}
