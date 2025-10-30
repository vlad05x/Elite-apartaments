"use client";
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactModal({ open, onClose, phone, whatsapp, telegram }:{ open:boolean; onClose:()=>void; phone:string; whatsapp:string; telegram:string; }){
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 bg-black/60 backdrop-blur flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="bg-coal border border-white/10 rounded-2xl p-6 w-full max-w-md"
          >
            <div className="text-lg font-medium">Contact Agent</div>
            <p className="text-white/70 text-sm mt-1">Choose a preferred channel</p>
            <div className="mt-4 grid gap-3">
              <a className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10" href={`tel:${phone}`}>Call • {phone}</a>
              <a className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10" href={whatsapp} target="_blank">WhatsApp</a>
              <a className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10" href={telegram} target="_blank">Telegram</a>
              <button onClick={onClose} className="mt-2 text-white/60 hover:text-white text-sm">Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
