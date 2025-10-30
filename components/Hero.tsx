"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 80]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.1]);

  return (
    <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=2400&auto=format&fit=crop"
          alt="Dubai skyline"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-coal" />
      </motion.div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex flex-col items-start justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl leading-tight max-w-3xl"
        >
          Find Your <span className="text-gold">Dream Home</span> in Dubai
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-white/80 mt-4 max-w-xl"
        >
          Luxury apartments and penthouses across Dubai Marina, Downtown, Palm Jumeirah and more.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 mt-8"
        >
          <Link href="/properties" className="px-6 py-3 rounded-full bg-gold text-coal font-medium shadow-elevated hover:brightness-105">Browse Properties</Link>
          <a href="#quick-search" className="px-6 py-3 rounded-full border border-white/20 hover:border-gold">Quick Search</a>
        </motion.div>
      </div>
    </section>
  );
}
