import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    google: any;
  }
}

interface MapComponentProps {
  location: { lat: number; lng: number };
  title?: string;
  zoom?: number;
}

const MapComponent = ({ location, title = "Bus Position", zoom = 15 }: MapComponentProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    if (window.google && mapRef.current) {
        const center = { lat: location.lat, lng: location.lng };
        
        // Initialize Map
        googleMapRef.current = new window.google.maps.Map(mapRef.current, {
          center,
          zoom,
          mapId: "DEMO_MAP_ID",
          styles: [
            {
              "featureType": "poi",
              "stylers": [{ "visibility": "off" }]
            }
          ]
        });

        // Add Marker
        const parser = new DOMParser();
        const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24"><path fill="#1e3a8a" stroke="#ffffff" stroke-width="2" d="M12,2C8.13,2,5,5.13,5,9c0,5.25,7,13,7,13s7-7.75,7-13C19,5.13,15.87,2,12,2z"/></svg>`;
        const pinSvg = parser.parseFromString(svgString, "image/svg+xml").documentElement;

        markerRef.current = new window.google.maps.marker.AdvancedMarkerElement({
          position: center,
          map: googleMapRef.current,
          title: title,
          content: pinSvg
        });
    }
  }, []);

  useEffect(() => {
    if (googleMapRef.current && markerRef.current) {
        const center = { lat: location.lat, lng: location.lng };
        googleMapRef.current.panTo(center);
        markerRef.current.position = center;
    }
  }, [location]);

  return (
    <div className="map-container" style={{ position: 'relative' }}>
      {!window.google && (
         <div className="glass-panel" style={{ position: 'absolute', inset: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: 'rgba(255,255,255,0.9)' }}>
            <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
               <Navigation size={42} className="animate-pulse" />
            </div>
            <h4 style={{ fontWeight: 800 }}>Simulator Active</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', maxWidth: '200px' }}>
              Connect valid API key for Google Maps. Current: AIzaSyA_MOCK_KEY
            </p>
         </div>
      )}
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} id="google-map-element" />
    </div>
  );
};

import { Navigation } from 'lucide-react';

export default MapComponent;
