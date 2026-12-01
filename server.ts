import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TARGET_EMAIL = 'admin@shingalcommunitycare.com.au';
const PORT = Number(process.env.PORT) || 3000;

interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  explanation: string;
}

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(input: string): string {
  return input.replace(/[\r\n]+/g, ' ').trim();
}

function validateEnquiry(body: unknown): { data?: EnquiryPayload; error?: string } {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request body.' };
  }

  const raw = body as Record<string, unknown>;
  if (
    typeof raw.fullName !== 'string' ||
    typeof raw.phone !== 'string' ||
    typeof raw.email !== 'string' ||
    typeof raw.explanation !== 'string'
  ) {
    return { error: 'All fields are required.' };
  }

  const fullName = stripHeaderBreaks(raw.fullName);
  const phone = stripHeaderBreaks(raw.phone);
  const email = stripHeaderBreaks(raw.email);
  const explanation = raw.explanation.trim();

  if (fullName.length < 2 || fullName.length > 120) {
    return { error: 'Please enter a valid full name.' };
  }

  const cleanPhone = phone.replace(/[\s()-]/g, '');
  if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
    return { error: 'Please enter a valid phone number.' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return { error: 'Please enter a valid email address.' };
  }

  if (explanation.length < 2 || explanation.length > 4000) {
    return { error: 'Please enter details about how we can help.' };
  }

  return {
    data: { fullName, phone, email, explanation },
  };
}

async function sendViaResend(
  data: EnquiryPayload,
  referenceCode: string
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { sent: false };

  const fromAddress =
    process.env.EMAIL_FROM?.trim() || 'Shingal Community Care <onboarding@resend.dev>';

  const textBody = [
    `New NDIS Support Enquiry (${referenceCode})`,
    `Full Name: ${data.fullName}`,
    `Phone Number: ${data.phone}`,
    `Email: ${data.email}`,
    '',
    'Message:',
    data.explanation,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: sans-serif; color: #2A1508; max-width: 600px;">
      <h2 style="color: #3D1F0D;">New NDIS Support Enquiry (${escapeHtml(referenceCode)})</h2>
      <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p><strong>Phone Number:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Details:</strong></p>
      <p style="white-space: pre-line; background: #F6F4EE; padding: 12px; border-radius: 8px;">${escapeHtml(data.explanation)}</p>
    </div>
  `;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [TARGET_EMAIL],
      reply_to: data.email,
      subject: `NDIS Support Enquiry (${referenceCode}) - ${data.fullName}`,
      text: textBody,
      html: htmlBody,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    return { sent: false, error: `Email service error (${response.status}): ${errText}` };
  }

  return { sent: true };
}

async function sendViaSmtp(
  data: EnquiryPayload,
  referenceCode: string
): Promise<{ sent: boolean; error?: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return { sent: false };

  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = port === 465;
  const fromAddress = process.env.EMAIL_FROM?.trim() || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const textBody = [
    `New NDIS Support Enquiry (${referenceCode})`,
    `Full Name: ${data.fullName}`,
    `Phone Number: ${data.phone}`,
    `Email: ${data.email}`,
    '',
    'Message:',
    data.explanation,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: sans-serif; color: #2A1508; max-width: 600px;">
      <h2 style="color: #3D1F0D;">New NDIS Support Enquiry (${escapeHtml(referenceCode)})</h2>
      <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p><strong>Phone Number:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Details:</strong></p>
      <p style="white-space: pre-line; background: #F6F4EE; padding: 12px; border-radius: 8px;">${escapeHtml(data.explanation)}</p>
    </div>
  `;

  await transporter.sendMail({
    from: fromAddress,
    to: TARGET_EMAIL,
    replyTo: data.email,
    subject: `NDIS Support Enquiry (${referenceCode}) - ${data.fullName}`,
    text: textBody,
    html: htmlBody,
  });

  return { sent: true };
}

async function sendViaFormSubmit(
  data: EnquiryPayload,
  referenceCode: string,
  originHeader: string
): Promise<{ sent: boolean; needsActivation?: boolean; error?: string }> {
  const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: originHeader,
      Referer: `${originHeader}/`,
    },
    body: JSON.stringify({
      _subject: `NDIS Support Enquiry (${referenceCode}) - ${data.fullName}`,
      _replyto: data.email,
      _template: 'table',
      Reference: referenceCode,
      'Full Name': data.fullName,
      'Phone Number': data.phone,
      Email: data.email,
      Message: data.explanation,
    }),
  });

  const result = (await response.json().catch(() => null)) as {
    success?: boolean | string;
    message?: string;
  } | null;

  if (response.ok && result && (result.success === true || result.success === 'true')) {
    return { sent: true };
  }

  const msg = typeof result?.message === 'string' ? result.message : '';
  if (msg.toLowerCase().includes('activat')) {
    return {
      sent: false,
      needsActivation: true,
      error: `A one-time activation email has been sent to ${TARGET_EMAIL}. Please click the activation link in that inbox once, or add SMTP / Resend credentials in Secrets.`,
    };
  }

  return {
    sent: false,
    error: msg || 'Email relay could not deliver the message right now.',
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries sent recently. Please wait a few minutes or call 0484 062 496.',
      });
      return;
    }

    const validation = validateEnquiry(req.body);
    if (!validation.data) {
      res.status(400).json({ ok: false, error: validation.error });
      return;
    }

    const data = validation.data;
    const referenceCode = `SCC-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      if (process.env.RESEND_API_KEY?.trim()) {
        const resendResult = await sendViaResend(data, referenceCode);
        if (resendResult.sent) {
          res.status(200).json({ ok: true, referenceCode, targetEmail: TARGET_EMAIL });
          return;
        }
        res.status(502).json({
          ok: false,
          error: resendResult.error || 'Unable to send email via configured mail provider.',
        });
        return;
      }

      if (process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()) {
        const smtpResult = await sendViaSmtp(data, referenceCode);
        if (smtpResult.sent) {
          res.status(200).json({ ok: true, referenceCode, targetEmail: TARGET_EMAIL });
          return;
        }
      }

      const appOrigin =
        process.env.APP_URL?.trim() ||
        `${req.protocol}://${req.get('host') || 'shingalcommunitycare.com.au'}`;
      const relayResult = await sendViaFormSubmit(data, referenceCode, appOrigin);

      if (relayResult.sent) {
        res.status(200).json({ ok: true, referenceCode, targetEmail: TARGET_EMAIL });
        return;
      }

      res.status(relayResult.needsActivation ? 424 : 503).json({
        ok: false,
        needsActivation: Boolean(relayResult.needsActivation),
        error:
          relayResult.error ||
          `Direct email delivery requires SMTP or Resend credentials in environment secrets, or one-time FormSubmit activation at ${TARGET_EMAIL}.`,
      });
    } catch (error) {
      console.error('Enquiry email error:', error);
      res.status(500).json({
        ok: false,
        error: `Unable to send your enquiry right now. Please try again or call 0484 062 496.`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
