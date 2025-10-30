import Image from 'next/image';
import { notFound } from 'next/navigation';
import { properties } from '@/lib/data';
import Map from '@/components/Map';
import ContactPanel from '@/components/ContactPanel';
import { Suspense } from 'react';
import type { Metadata } from 'next';

export const revalidate = 120;

export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = properties.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: `${p.title} • ${p.location}`,
    description: p.description,
    openGraph: {
      title: `${p.title} • ${p.location}`,
      description: p.description,
      images: p.images.slice(0, 1).map((url) => ({ url })),
    },
  };
}

export default async function PropertyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  if (!property) return notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-3 rounded-2xl overflow-hidden border border-white/10">
            <div className="relative aspect-[4/3] col-span-2 md:col-span-1">
              <Image src={property.images[0]} alt={property.title} fill className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] hidden md:block">
              <Image src={property.images[1] || property.images[0]} alt={property.title} fill className="object-cover" />
            </div>
          </div>
          <div className="mt-8">
            <h1 className="font-display text-3xl">{property.title}</h1>
            <div className="text-white/70 mt-2">{property.location} • {property.areaSqm} m² • {property.bedrooms} BR</div>
            <p className="text-white/80 mt-4 leading-relaxed">{property.description}</p>
          </div>
          <div className="mt-8">
            <h2 className="font-display text-2xl mb-3">Location</h2>
            <Suspense fallback={<div className="h-80 rounded-2xl bg-white/5" /> }>
              <Map lat={property.latitude} lng={property.longitude} title={property.title} />
            </Suspense>
          </div>
        </div>
        <div>
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-white/10 p-5 bg-white/5">
              <div className="text-gold text-2xl font-semibold">AED {property.price.toLocaleString()} {property.type === 'rent' ? '/yr' : ''}</div>
              <div className="text-white/70 text-sm mt-1">{property.type === 'sale' ? 'For Sale' : 'For Rent'}</div>
              <div className="grid grid-cols-3 gap-3 text-sm mt-4">
                <div className="rounded-lg bg-white/5 p-3 text-center">{property.bedrooms} BR</div>
                <div className="rounded-lg bg-white/5 p-3 text-center">{property.bathrooms} Baths</div>
                <div className="rounded-lg bg-white/5 p-3 text-center">{property.areaSqm} m²</div>
              </div>
              <ContactPanel phone={property.agent.phone} whatsapp={property.agent.whatsappUrl} telegram={property.agent.telegramUrl} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
