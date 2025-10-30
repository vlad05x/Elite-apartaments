import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const form = await req.formData();
  const payload = Object.fromEntries(form.entries());
  // Here you could integrate with an email service or Telegram bot.
  // For now, just echo success.
  console.log('Contact form submission:', payload);
  return NextResponse.json({ ok: true });
}
