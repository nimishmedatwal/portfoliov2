import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Fallback: log and pretend success during development (no key set yet)
    console.log('[Contact form]', { name, email, message });
    return NextResponse.json({ ok: true });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['medatwalnimish@gmail.com'],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#050505;color:#f0f0f0;padding:32px;border:1px solid #00fff022;border-radius:4px;">
          <h2 style="color:#00fff0;margin-top:0;">New message from your portfolio</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#888;font-size:13px;">Name</td><td style="padding:8px 0;color:#f0f0f0;">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#888;font-size:13px;">Email</td><td style="padding:8px 0;color:#00fff0;">${email}</td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #ffffff11;margin:16px 0;"/>
          <p style="color:#f0f0f0;line-height:1.6;white-space:pre-wrap;">${message}</p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error('Resend error:', err);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
