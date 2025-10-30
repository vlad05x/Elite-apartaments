import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="font-display text-lg"><span className="text-gold">Dubai</span> Luxury Homes</div>
          <p className="text-white/60 mt-2 max-w-sm">Curated selection of premium homes across Dubai's most prestigious districts.</p>
        </div>
        <div className="text-white/80 text-sm grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="text-white">Explore</div>
            <Link href="/properties" className="block hover:text-gold">Properties</Link>
            <Link href="/about" className="block hover:text-gold">About</Link>
            <Link href="/contact" className="block hover:text-gold">Contact</Link>
          </div>
          <div className="space-y-2">
            <div className="text-white">Contact</div>
            <a href="mailto:info@example.com" className="block hover:text-gold">info@example.com</a>
            <a href="https://wa.me/971501234567" className="block hover:text-gold">WhatsApp</a>
            <a href="https://t.me/your_agent" className="block hover:text-gold">Telegram</a>
          </div>
        </div>
        <div className="flex md:justify-end items-end">
          <Link href="/contact" className="px-5 py-3 rounded-full bg-gold text-coal font-medium shadow-elevated hover:brightness-105">Request a Call</Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">© {new Date().getFullYear()} Dubai Luxury Homes. All rights reserved.</div>
    </footer>
  );
}
