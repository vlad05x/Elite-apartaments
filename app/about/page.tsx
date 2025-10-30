import Image from 'next/image';

export const metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="font-display text-3xl">About Our Agency</h1>
          <p className="text-white/70 mt-4">We are a boutique real estate agency focused on luxury residences across Dubai. Our mission is to provide white-glove service, unparalleled market expertise, and a curated selection of properties.</p>
          <ul className="mt-6 space-y-2 text-white/80">
            <li>• Trusted developer partnerships</li>
            <li>• Multilingual agents</li>
            <li>• End-to-end concierge</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
            <Image src="https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?q=80&w=1200&auto=format&fit=crop" alt="Office" fill className="object-cover" />
          </div>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 mt-8">
            <Image src="https://images.unsplash.com/photo-1582582621959-632ae4a91210?q=80&w=1200&auto=format&fit=crop" alt="Team" fill className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
