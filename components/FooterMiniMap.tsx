'use client';

import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/machines';

const WORKSHOP_POSITION = COMPANY_INFO.coordinates;

function WorkshopPin() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={WORKSHOP_POSITION}
        title="Raj Engineering — Pipaliya, Rajkot"
        onClick={() => setInfoOpen((open) => !open)}
      >
        <Pin background="#00d4aa" borderColor="#061018" glyphColor="#061018" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => setInfoOpen(false)}
          headerContent={
            <span className="font-semibold text-slate-900 text-xs">Raj Engineering</span>
          }
        >
          <div className="max-w-[190px] text-[11px] leading-snug text-slate-700">
            <p>{COMPANY_INFO.location}</p>
            <a
              href={COMPANY_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export default function FooterMiniMap() {
  const envKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';
  const [apiKey, setApiKey] = useState<string>(envKey);
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing'>(
    envKey ? 'ready' : 'loading'
  );

  useEffect(() => {
    if (envKey) {
      return;
    }

    let cancelled = false;
    fetch('/api/maps-config', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { apiKey: '' }))
      .then((data: { apiKey?: string }) => {
        if (cancelled) return;
        const resolved = typeof data.apiKey === 'string' ? data.apiKey.trim() : '';
        if (resolved) {
          setApiKey(resolved);
          setStatus('ready');
        } else {
          setStatus('missing');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('missing');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [envKey]);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="font-semibold text-white text-xs">Workshop Location</span>
        <a
          href={COMPANY_INFO.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#00d4aa] hover:text-[#1de4bc] whitespace-nowrap shrink-0"
        >
          <span>Get Directions</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <div className="relative h-[196px] w-full overflow-hidden rounded-lg border border-slate-800 bg-[#0b111e]">
        {status === 'ready' && apiKey ? (
          <APIProvider apiKey={apiKey} language="en" region="IN">
            <GoogleMap
              defaultCenter={WORKSHOP_POSITION}
              defaultZoom={13}
              mapId="DEMO_MAP_ID"
              colorScheme="DARK"
              gestureHandling="cooperative"
              zoomControl={true}
              mapTypeControl={false}
              streetViewControl={false}
              fullscreenControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <WorkshopPin />
            </GoogleMap>
          </APIProvider>
        ) : (
          <a
            href={COMPANY_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-xs text-slate-300 transition-colors hover:bg-slate-900/70"
          >
            <MapPin className="h-5 w-5 text-[#00d4aa]" aria-hidden="true" />
            <span className="font-medium text-white">
              {status === 'loading' ? 'Loading workshop map…' : COMPANY_INFO.location}
            </span>
            {status === 'missing' && (
              <span className="text-[11px] text-[#00d4aa] underline underline-offset-4">
                View on Google Maps
              </span>
            )}
          </a>
        )}
      </div>

      <p className="mt-2 text-[11px] text-slate-400">
        {COMPANY_INFO.location}
      </p>
    </div>
  );
}
