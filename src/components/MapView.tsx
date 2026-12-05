import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import type { Destination } from '../data/types';
import { categoryById } from '../data/categories';
import { useI18n } from '../i18n';

const SRI_LANKA_CENTER: [number, number] = [7.85, 80.7];

function pinIcon(d: Destination, number?: number) {
  const cat = categoryById(d.categories[0]);
  const inner = number != null ? String(number) : cat.icon;
  return L.divIcon({
    className: '',
    html: `<div class="pin${number != null ? ' pin-num' : ''}" style="background:${cat.color}"><span>${inner}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

function FitBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  // Leaflet measures its container once; re-measure whenever layout changes
  // (lazy loading, sticky sidebars, mobile rotation) so tiles fill the box.
  useEffect(() => {
    const el = map.getContainer();
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(el);
    return () => ro.disconnect();
  }, [map]);
  useEffect(() => {
    if (points.length === 1) map.setView(points[0], 10);
    else if (points.length > 1) map.fitBounds(L.latLngBounds(points), { padding: [40, 40], maxZoom: 10 });
  }, [map, points]);
  return null;
}

export interface MapViewProps {
  destinations: Destination[];
  /** Draw a numbered route in the given order. */
  route?: boolean;
  className?: string;
  zoom?: number;
}

export default function MapView({ destinations, route = false, className, zoom = 7 }: MapViewProps) {
  const { t, lt } = useI18n();
  const points = useMemo(
    () => destinations.map((d) => [d.coords.lat, d.coords.lng] as [number, number]),
    [destinations],
  );

  return (
    <div className={`map-wrap ${className ?? ''}`}>
      <MapContainer center={SRI_LANKA_CENTER} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds points={points} />
        {route && points.length > 1 && (
          <Polyline positions={points} pathOptions={{ color: '#0b4f4a', weight: 3, dashArray: '6 8' }} />
        )}
        {destinations.map((d, i) => (
          <Marker key={`${d.id}-${i}`} position={[d.coords.lat, d.coords.lng]} icon={pinIcon(d, route ? i + 1 : undefined)}>
            <Popup>
              <div className="map-popup">
                <h3>{lt(d.name)}</h3>
                <p>{d.tagline}</p>
                <Link to={`/destinations/${d.id}`}>{t('map.view')} →</Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
