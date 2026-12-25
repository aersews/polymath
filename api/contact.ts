/**
 * Optional Vercel Serverless Function for sending contact enquiries via Resend.
 * Set VITE_CONTACT_FORM_ENDPOINT=/api/contact and RESEND_API_KEY in Vercel env vars.
 * If unset, the site works with Formspree or direct mailto fallback.
 */

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
  turnstileToken?: unknown;
}

interface ServerlessRequest {
  method?: string;
  body?: ContactRequestBody;
  headers: Record<string, string | string[] | undefined>;
}

interface ServerlessResponse {
  status: (code: number) => ServerlessResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

// Simple per-instance rate limit (pair with Vercel Firewall / Upstash in high-traffic setups)
const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (recentSubmissions.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    recentSubmissions.set(ip, hits);
    return true;
  }
  hits.push(now);
  recentSubmissions.set(ip, hits);
  return false;
}

export default async function handler(req: ServerlessRequest, res: ServerlessResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0])?.trim() || 'unknown';
  if (isRateLimited(ip)) {
    res.status(429).json({ error: 'Too many requests. Please try again later or email directly.' });
    return;
  }

  const body = req.body ?? {};
  // Honeypot silent success
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({ ok: true });
    return;
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const topic = typeof body.topic === 'string' ? body.topic.trim() : 'General enquiry';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || name.length > 120 || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length > 4000) {
    res.status(400).json({ error: 'Please provide a valid name, email address, and message.' });
    return;
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';
    if (!token) {
      res.status(400).json({ error: 'Spam check failed. Please retry.' });
      return;
    }
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: turnstileSecret, response: token, remoteip: ip }),
    });
    const verifyJson = (await verifyRes.json()) as { success?: boolean };
    if (!verifyJson.success) {
      res.status(400).json({ error: 'Spam check failed. Please retry.' });
      return;
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'chandan.cse.ai@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <noreply@aersews.in>';

  if (!resendApiKey) {
    res.status(503).json({ error: 'Email service not configured.' });
    return;
  }

  const sendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `[aersews.in] ${topic} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    }),
  });

  if (!sendRes.ok) {
    res.status(502).json({ error: 'Unable to send message right now. Please email directly.' });
    return;
  }

  res.status(200).json({ ok: true });
}
