"use client";
import { useState } from 'react';
import ContactModal from '@/components/ContactModal';

export default function ContactPanel({ phone, whatsapp, telegram }: { phone: string; whatsapp: string; telegram: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-5">
      <button onClick={() => setOpen(true)} className="w-full px-4 py-3 rounded-xl bg-gold text-coal font-medium">Contact Agent</button>
      <ContactModal open={open} onClose={() => setOpen(false)} phone={phone} whatsapp={whatsapp} telegram={telegram} />
      <div className="text-xs text-white/50 mt-3 text-center">Or email <a className="underline" href="mailto:info@example.com">info@example.com</a></div>
    </div>
  );
}
