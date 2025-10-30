"use client";
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const LeafletMap = dynamic(() => import('./LeafletMap'), { ssr: false });

export default function Map({ lat, lng, title }: { lat: number; lng: number; title: string }) {
  const style = useMemo(() => ({ height: '360px', width: '100%', borderRadius: '16px', overflow: 'hidden' }), []);
  return (
    <div style={style} className="border border-white/10">
      <LeafletMap lat={lat} lng={lng} title={title} />
    </div>
  );
}
