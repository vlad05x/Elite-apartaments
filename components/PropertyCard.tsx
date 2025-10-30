"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Property } from '@/types/property';

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/property/${property.id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className="overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-gold/60 transition-colors backdrop-blur"
      >
        <div className="relative aspect-[4/3]">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full bg-coal/80 border border-white/10">
            {property.type === 'sale' ? 'For Sale' : 'For Rent'}
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{property.title}</h3>
            <div className="text-gold font-semibold">{property.type === 'sale' ? 'AED ' : 'AED '}{property.price.toLocaleString()} {property.type === 'rent' ? '/yr' : ''}</div>
          </div>
          <div className="text-white/60 text-sm mt-1">{property.location} • {property.areaSqm} m²</div>
          <div className="text-white/70 text-xs mt-3 flex gap-3">
            <span>{property.bedrooms} BR</span>
            <span>{property.bathrooms} Baths</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
