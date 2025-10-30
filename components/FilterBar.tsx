"use client";
import { useState, useEffect } from 'react';

export interface FiltersState {
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  type?: 'sale' | 'rent' | 'all';
  district?: string;
}

export default function FilterBar({
  onChange,
  districts,
}: {
  onChange: (filters: FiltersState) => void;
  districts: string[];
}) {
  const [filters, setFilters] = useState<FiltersState>({ type: 'all' });

  useEffect(() => onChange(filters), [filters, onChange]);

  return (
    <div id="quick-search" className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
      <input
        type="number"
        placeholder="Min price (AED)"
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm"
        onChange={(e) => setFilters((f) => ({ ...f, minPrice: Number(e.target.value) || undefined }))}
      />
      <input
        type="number"
        placeholder="Max price (AED)"
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm"
        onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) || undefined }))}
      />
      <select
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm"
        onChange={(e) => setFilters((f) => ({ ...f, minBedrooms: Number(e.target.value) || undefined }))}
        defaultValue=""
      >
        <option value="" className="bg-coal">Bedrooms</option>
        <option className="bg-coal" value="1">1+</option>
        <option className="bg-coal" value="2">2+</option>
        <option className="bg-coal" value="3">3+</option>
        <option className="bg-coal" value="4">4+</option>
      </select>
      <select
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm"
        onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value as any }))}
        defaultValue="all"
      >
        <option className="bg-coal" value="all">All</option>
        <option className="bg-coal" value="sale">For Sale</option>
        <option className="bg-coal" value="rent">For Rent</option>
      </select>
      <select
        className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm"
        onChange={(e) => setFilters((f) => ({ ...f, district: e.target.value || undefined }))}
        defaultValue=""
      >
        <option value="" className="bg-coal">All Districts</option>
        {districts.map((d) => (
          <option className="bg-coal" key={d} value={d}>{d}</option>
        ))}
      </select>
    </div>
  );
}
