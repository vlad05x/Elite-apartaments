import Hero from '@/components/Hero';
import PropertyGrid from '@/components/PropertyGrid';
import { properties } from '@/lib/data';
import Link from 'next/link';

export const revalidate = 60;

export default function HomePage() {
  const featured = properties.slice(0, 6);
  return (
    <div>
      <Hero />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
        <div className="bg-coal/70 border border-white/10 rounded-2xl p-6">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl">Featured Properties</h2>
            <Link href="/properties" className="text-gold text-sm">View all →</Link>
          </div>
          <div className="mt-6">
            <PropertyGrid properties={featured} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="font-display text-3xl">Dubai Luxury, Redefined</h3>
            <p className="text-white/70 mt-3">Minimalist design, iconic skyline, beach living. Explore handpicked residences from Marina to Palm and Downtown.</p>
            <Link href="/about" className="inline-block mt-6 px-5 py-3 rounded-full border border-white/20 hover:border-gold">About Us</Link>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[16/10] bg-[url('https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />
        </div>
      </section>
    </div>
  );
}
