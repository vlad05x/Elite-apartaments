"use client";
import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setStatus('Sending...');
    const res = await fetch('/api/contact', { method: 'POST', body: formData });
    if (res.ok) setStatus('Thank you! We will contact you shortly.');
    else setStatus('Something went wrong. Please try again.');
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <h1 className="font-display text-3xl">Contact Us</h1>
      <p className="text-white/70 mt-2">Email, WhatsApp or Telegram — whichever you prefer.</p>

      <form action={onSubmit} className="mt-8 grid gap-4 bg-white/5 border border-white/10 p-6 rounded-2xl">
        <input name="name" required placeholder="Your name" className="bg-transparent border border-white/10 rounded-lg px-3 py-2" />
        <input name="email" required type="email" placeholder="Email" className="bg-transparent border border-white/10 rounded-lg px-3 py-2" />
        <input name="phone" placeholder="Phone" className="bg-transparent border border-white/10 rounded-lg px-3 py-2" />
        <textarea name="message" required rows={5} placeholder="Message" className="bg-transparent border border-white/10 rounded-lg px-3 py-2" />
        <button className="px-5 py-3 rounded-xl bg-gold text-coal font-medium">Send Message</button>
        {status && <div className="text-sm text-white/70">{status}</div>}
      </form>

      <div className="mt-6 text-sm text-white/80">
        Or reach us directly:
        <div className="mt-2 flex gap-4">
          <a className="underline" href="mailto:info@example.com">Email</a>
          <a className="underline" href="https://wa.me/971501234567" target="_blank">WhatsApp</a>
          <a className="underline" href="https://t.me/your_agent" target="_blank">Telegram</a>
        </div>
      </div>
    </div>
  );
}
