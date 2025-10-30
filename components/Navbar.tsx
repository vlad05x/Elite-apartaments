"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 z-50 w-full transition-colors ${
        scrolled ? 'bg-coal/80 backdrop-blur border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-xl tracking-wide">
          <span className="text-gold">Dubai</span> Luxury Homes
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/properties" className="hover:text-gold transition-colors">Properties</Link>
          <Link href="/about" className="hover:text-gold transition-colors">About</Link>
          <Link href="/contact" className="hover:text-gold transition-colors">Contact</Link>
          <Link href="/properties" className="px-4 py-2 rounded-full border border-gold text-gold hover:bg-gold hover:text-coal transition-colors">Find Home</Link>
        </nav>
        <Link href="/properties" className="md:hidden px-3 py-1.5 rounded-full border border-gold text-gold text-sm">Explore</Link>
      </div>
    </motion.header>
  );
}
