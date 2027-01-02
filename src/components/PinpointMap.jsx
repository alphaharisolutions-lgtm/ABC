"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Navigation, Plus, Minus, MapPin, Compass, ExternalLink } from 'lucide-react';

const MAPLIBRE_SCRIPT_URL = 'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js';
const MAPLIBRE_CSS_URL = 'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css';
const DEFAULT_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

// ABC Hospital Khammam Coordinates (Bonakal Road, Jammibanda, Khammam)
const HOSPITAL_COORDS = {
  lat: 17.2473,
  lng: 80.1514,
  title: 'ABC Hospital',
  subtitle: 'Bonakal Road, Jammibanda, Khammam',
};

let scriptPromise = null;
function loadMapLibre() {
  if (typeof window === 'undefined') return Promise.reject(new Error('SSR'));
  if (window.maplibregl) return Promise.resolve(window.maplibregl);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      // Inject CSS
      if (!document.querySelector(`link[href="${MAPLIBRE_CSS_URL}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = MAPLIBRE_CSS_URL;
        document.head.appendChild(link);
      }

      // Inject JS
      const script = document.createElement('script');
      script.src = MAPLIBRE_SCRIPT_URL;
      script.async = true;
      script.onload = () => resolve(window.maplibregl);
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error('Failed to load MapLibre GL script'));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

export default function PinpointMap({
  lat = HOSPITAL_COORDS.lat,
  lng = HOSPITAL_COORDS.lng,
  zoom = 15.2,
  title = HOSPITAL_COORDS.title,
  subtitle = HOSPITAL_COORDS.subtitle,
  className = '',
}) {
  const containerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    let loaded = false;
    let stopWaiting = () => {};

    // The map library is large, so it only loads when the map is about to be seen
    const nearView = new Promise((resolve) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          resolve();
        },
        { rootMargin: '800px 0px' }
      );
      observer.observe(containerRef.current);
      stopWaiting = () => observer.disconnect();
    });

    nearView
      .then(loadMapLibre)
      .then((maplibregl) => {
        if (isCancelled || !containerRef.current) return;

        // Initialize MapLibre
        const map = new maplibregl.Map({
          container: containerRef.current,
          style: DEFAULT_STYLE_URL,
          center: [lng, lat],
          zoom: zoom,
          attributionControl: false,
          interactive: true,
          cooperativeGestures: true,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
        });

        mapInstanceRef.current = map;

        map.on('load', () => {
          if (isCancelled) return;
          loaded = true;
          setMapLoaded(true);

          // Add custom HTML marker matching Framer Pinpoint Map
          const el = document.createElement('div');
          el.className = 'pp-marker-container';
          el.style.display = 'flex';
          el.style.flexDirection = 'column';
          el.style.alignItems = 'center';
          el.style.cursor = 'pointer';

          el.innerHTML = `
            <div style="
              position: relative;
              background: #ffffff;
              color: #0f172a;
              padding: 6px 12px;
              border-radius: 9999px;
              font-family: inherit;
              box-shadow: 0 10px 25px -5px rgba(0,0,0,0.2), 0 8px 10px -6px rgba(0,0,0,0.1);
              border: 1px solid rgba(226, 232, 240, 0.9);
              display: flex;
              align-items: center;
              gap: 6px;
              margin-bottom: 6px;
              transform: translateY(0);
              animation: ppBounce 2.4s ease-in-out infinite;
              white-space: nowrap;
            ">
              <span style="width: 8px; height: 8px; border-radius: 50%; background: #10b981; display: inline-block;"></span>
              <span style="font-weight: 800; font-size: 12px; letter-spacing: -0.01em;">${title}</span>
              <span style="font-size: 10px; color: #64748b; font-weight: 600;">• 24/7 Open</span>
            </div>
            <div style="position: relative; display: flex; align-items: center; justify-content: center;">
              <span style="
                position: absolute;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: rgba(230, 67, 148, 0.35);
                animation: ppPulse 2s cubic-bezier(0, 0, 0.2, 1) infinite;
              "></span>
              <div style="
                position: relative;
                width: 22px;
                height: 22px;
                background: linear-gradient(135deg, #e64394 0%, #841347 100%);
                border-radius: 50%;
                border: 2.5px solid #ffffff;
                box-shadow: 0 4px 12px rgba(230, 67, 148, 0.45);
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                <div style="width: 6px; height: 6px; border-radius: 50%; background: #ffffff;"></div>
              </div>
            </div>
          `;

          new maplibregl.Marker({ element: el, anchor: 'bottom' })
            .setLngLat([lng, lat])
            .addTo(map);
        });

        map.on('error', () => {
          if (!isCancelled && !loaded) setLoadError(true); // one missing tile is no reason to drop the map
        });
      })
      .catch((err) => {
        console.warn('MapLibre load error:', err);
        if (!isCancelled) setLoadError(true);
      });

    return () => {
      isCancelled = true;
      stopWaiting();
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, zoom, title]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn({ duration: 300 });
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut({ duration: 300 });
    }
  };

  const handleRecenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo({
        center: [lng, lat],
        zoom: zoom,
        essential: true,
        duration: 800,
      });
    }
  };

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div
      className={`relative w-full h-[280px] sm:h-[400px] lg:h-[430px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.35)] select-none isolation-auto ${className}`}
    >
      <style>{`
        @keyframes ppPulse {
          0% { transform: scale(0.8); opacity: 0.9; }
          70% { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes ppBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>

      {/* MapLibre WebGL Canvas Container */}
      <div ref={containerRef} className={`w-full h-full ${loadError ? 'hidden' : 'block'}`} />

      {/* Fallback / Loading Skeleton */}
      {!mapLoaded && !loadError && (
        <div className="absolute inset-0 bg-slate-900/95 flex flex-col items-center justify-center gap-3 z-10 pointer-events-none">
          <div className="w-8 h-8 rounded-full border-2 border-pink-400 border-t-transparent animate-spin" />
          <span className="text-xs font-semibold text-slate-300">Loading Pinpoint Map...</span>
        </div>
      )}

      {/* Fallback Static Iframe if CDN is blocked */}
      {loadError && (
        <iframe
          title="ABC Hospital Map"
          className="w-full h-full border-0 filter saturate-110"
          src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
          loading="lazy"
        />
      )}

      {/* -------------------------------------------------------------
          FLOATING UI CONTROLS (Framer Pinpoint Map signature controls)
          ------------------------------------------------------------- */}

      {/* Floating Action Button: "Get Directions" (Top Left) */}
      <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-20 pointer-events-auto">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-white/95 hover:bg-white text-slate-900 font-bold text-xs sm:text-[13px] tracking-tight shadow-[0_8px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.24)] border border-slate-200/80 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <Navigation className="w-3.5 h-3.5 text-[#e64394] fill-[#e64394]" />
          <span>Get Directions</span>
          <ExternalLink className="w-3 h-3 text-slate-400" />
        </a>
      </div>

      {/* Floating Zoom & Recenter Controls (Bottom Right) */}
      <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-20 flex flex-col gap-2 pointer-events-auto">
        
        {/* Recenter Button */}
        <button
          onClick={handleRecenter}
          title="Recenter Hospital"
          aria-label="Recenter Hospital"
          className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-white/95 hover:bg-white text-slate-700 hover:text-slate-900 flex items-center justify-center shadow-lg border border-slate-200/80 transition-all active:scale-95"
        >
          <Compass className="w-4 h-4 text-[#e64394]" />
        </button>

        {/* Zoom Stack (+ / -) */}
        <div className="flex flex-col rounded-xl bg-white/95 overflow-hidden shadow-lg border border-slate-200/80">
          <button
            onClick={handleZoomIn}
            title="Zoom in"
            aria-label="Zoom in"
            className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors border-b border-slate-200/60 active:bg-slate-100"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            title="Zoom out"
            aria-label="Zoom out"
            className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors active:bg-slate-100"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Floating Bottom Card Tag with Hospital Address info */}
      <div className="absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4 z-20 pointer-events-auto hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/85 border border-white/10 text-white shadow-lg">
        <MapPin className="w-3.5 h-3.5 text-[#e64394] shrink-0" />
        <span className="text-[11px] font-medium text-slate-200 tracking-tight">
          Khammam, Telangana – 507001
        </span>
      </div>

    </div>
  );
}
