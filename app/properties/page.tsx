"use client";
import PropertyGrid from '@/components/PropertyGrid';
import FilterBar, { type FiltersState } from '@/components/FilterBar';
import { properties, districts } from '@/lib/data';
import { useMemo, useState } from 'react';

export default function PropertiesPage() {
  const [filters, setFilters] = useState<FiltersState>({ type: 'all' });

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.type && filters.type !== 'all' && p.type !== filters.type) return false;
      if (filters.minPrice && p.price < filters.minPrice) return false;
      if (filters.maxPrice && p.price > filters.maxPrice) return false;
      if (filters.minBedrooms && p.bedrooms < filters.minBedrooms) return false;
      if (filters.district && p.location !== filters.district) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-12">
      <h1 className="font-display text-3xl">Explore Properties</h1>
      <p className="text-white/70 mt-2">Filter by price, district, type, bedrooms.</p>

      <div className="mt-6">
        <FilterBar onChange={setFilters} districts={districts} />
      </div>

      <div className="mt-8">
        <PropertyGrid properties={filtered} />
      </div>
    </div>
  );
}
