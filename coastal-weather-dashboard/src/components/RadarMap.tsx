import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useQuery } from '@tanstack/react-query';
import 'leaflet/dist/leaflet.css';

// Fuller Farm / Scarborough, ME
const CENTER: [number, number] = [43.602334208347756, -70.45676729695201];

const pinIcon = L.divIcon({
  html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="24" height="36">
    <path d="M12 1C7.03 1 3 5.03 3 10c0 6.75 9 25 9 25s9-18.25 9-25c0-4.97-4.03-9-9-9z"
      fill="#38bdf8" stroke="#0c1a2e" stroke-width="1.5"/>
    <circle cx="12" cy="10" r="3.5" fill="#0c1a2e"/>
  </svg>`,
  iconSize: [24, 36],
  iconAnchor: [12, 36],
  tooltipAnchor: [10, -20],
  className: '',
});
const ZOOM = 7;

const FRAME_MS = 500;
const PAUSE_MS = 2000;

interface RainViewerFrame {
  time: number;
  path: string;
}

interface RainViewerResponse {
  host: string;
  radar: {
    past: RainViewerFrame[];
    nowcast: RainViewerFrame[];
  };
}

async function fetchRainViewerFrames(): Promise<RainViewerResponse> {
  const res = await fetch('https://api.rainviewer.com/public/weather-maps.json');
  if (!res.ok) throw new Error('Failed to fetch RainViewer data');
  return res.json();
}

function RadarAnimator({ host, frames }: { host: string; frames: RainViewerFrame[] }) {
  const map = useMap();
  const layerRef = useRef<L.TileLayer | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelledRef = useRef(false);
  const [displayedTime, setDisplayedTime] = useState<Date | null>(null);

  useEffect(() => {
    if (frames.length === 0) return;

    cancelledRef.current = false;

    if (!layerRef.current) {
      layerRef.current = L.tileLayer('', {
        opacity: 0.65,
        zIndex: 10,
        minZoom: 1,
        maxZoom: 12,
      }).addTo(map);
    }

    const showFrame = (index: number) => {
      const frame = frames[index];
      layerRef.current!.setUrl(`${host}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`);
      setDisplayedTime(new Date(frame.time * 1000));
    };

    const scheduleNext = (index: number) => {
      if (cancelledRef.current) return;
      showFrame(index);
      const isLast = index === frames.length - 1;
      const delay = isLast ? PAUSE_MS : FRAME_MS;
      const nextIndex = isLast ? 0 : index + 1;
      timerRef.current = setTimeout(() => scheduleNext(nextIndex), delay);
    };

    scheduleNext(0);

    return () => {
      cancelledRef.current = true;
      if (timerRef.current) clearTimeout(timerRef.current);
      layerRef.current?.remove();
      layerRef.current = null;
    };
  }, [map, host, frames]);

  if (!displayedTime) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 12,
        left: 12,
        zIndex: 1000,
        background: 'rgba(15,23,42,0.85)',
        color: '#94a3b8',
        fontSize: 11,
        padding: '3px 8px',
        borderRadius: 6,
        pointerEvents: 'none',
      }}
    >
      {displayedTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })}
    </div>
  );
}

export function RadarMap() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['rainviewer'],
    queryFn: fetchRainViewerFrames,
    refetchInterval: 10 * 60 * 1000,
    staleTime: 10 * 60 * 1000,
  });

  const frames = data?.radar.past ?? [];

  return (
    <section className="bg-slate-800/70 rounded-2xl p-5 border border-slate-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-semibold text-lg">Local Radar</h2>
        <span className="text-xs text-slate-400">Pine Point · Scarborough, ME</span>
      </div>

      {isError ? (
        <div className="h-64 flex items-center justify-center text-red-400 text-sm rounded-xl bg-slate-900/40">
          Radar unavailable
        </div>
      ) : (
        <div className="rounded-xl overflow-hidden relative" style={{ height: 320 }}>
          {isPending && (
            <div className="absolute inset-0 z-10 animate-pulse bg-slate-700 rounded-xl" />
          )}
          <MapContainer
            center={CENTER}
            zoom={ZOOM}
            minZoom={4}
            maxZoom={10}
            style={{ height: '100%', width: '100%', background: '#0f172a' }}
            zoomControl={false}
            attributionControl={false}
            dragging={false}
            scrollWheelZoom={false}
            doubleClickZoom={false}
            touchZoom={false}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              minZoom={1}
              maxZoom={19}
            />
            <Marker position={CENTER} icon={pinIcon}>
              <Tooltip permanent direction="bottom" offset={[-6, 12]} className="radar-location-label">
                Balint Farm
              </Tooltip>
            </Marker>

            {frames.length > 0 && data && (
              <RadarAnimator host={data.host} frames={frames} />
            )}
          </MapContainer>
        </div>
      )}
    </section>
  );
}
