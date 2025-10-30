"use client";
import { useEffect, useRef } from 'react';
import type { Map as LeafletMap } from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function RLMap({ lat, lng, title }: { lat: number; lng: number; title: string }) {
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    return () => {
      if (!mapRef.current) return;
      const container = mapRef.current.getContainer();
      mapRef.current.remove();
      mapRef.current = null;
      if (container && (container as unknown as { _leaflet_id?: string })._leaflet_id) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        delete (container as any)._leaflet_id;
      }
    };
  }, []);

  return (
    // @ts-ignore react-leaflet typing hiccup in some setups
    <MapContainer
      center={[lat, lng]}
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%' }}
      whenCreated={(map) => {
        mapRef.current = map;
      }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {/* @ts-ignore */}
      <Marker position={[lat, lng]}>
        <Popup>{title}</Popup>
      </Marker>
    </MapContainer>
  );
}
