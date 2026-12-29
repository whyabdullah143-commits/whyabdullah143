import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const VALID_SERVICES = new Set([
  'Website Development',
  'AI Automation',
  'E-commerce Development',
  'App Development',
  'Digital Marketing',
  'Graphic Designing',
  'Shopify Development',
  'General Collaboration',
]);

const VALID_BUDGETS = new Set([
  'Under $1,000',
  '$1,000 - $3,000',
  '$3,000 - $7,500',
  '$7,500 - $15,000',
  '$15,000+',
  'To Be Discussed',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Basic in-memory per-IP rate limiting for the optional email relay.
const rateBucket = new Map<string, number[]>();
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL' && /^https?:\/\//.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  return `${proto}://${Array.isArray(host) ? host[0] : host}`;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBucket.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBucket.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBucket.set(ip, timestamps);
  return false;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Honest status check for optional email notification relay
  app.get('/api/inquire/status', (_req, res) => {
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.INQUIRY_FROM_EMAIL?.trim();
    const configured = Boolean(resendKey && fromEmail);
    res.json({
      emailRelayConfigured: configured,
      provider: configured ? 'resend' : null,
    });
  });

  // Optional email notification endpoint (never fabricates delivery)
  app.post('/api/inquire/email', async (req, res) => {
    try {
      const body = req.body ?? {};
      // Honeypot check
      if (typeof body.website === 'string' && body.website.trim().length > 0) {
        return res.status(400).json({ delivered: false, configured: false, reason: 'Request rejected.' });
      }

      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        return res.status(429).json({
          delivered: false,
          configured: true,
          reason: 'Too many email requests. Please wait before trying again.',
        });
      }

      const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const companyName = typeof body.companyName === 'string' ? body.companyName.trim() : '';
      const service = typeof body.service === 'string' ? body.service.trim() : '';
      const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
      const details = typeof body.details === 'string' ? body.details.trim() : '';
      const inquiryId = typeof body.inquiryId === 'string' ? body.inquiryId.trim() : '';

      if (
        fullName.length < 2 ||
        fullName.length > 100 ||
        email.length < 5 ||
        email.length > 160 ||
        !EMAIL_RE.test(email) ||
        companyName.length > 120 ||
        !VALID_SERVICES.has(service) ||
        !VALID_BUDGETS.has(budget) ||
        details.length < 10 ||
        details.length > 2500
      ) {
        return res.status(400).json({
          delivered: false,
          configured: false,
          reason: 'Invalid inquiry payload.',
        });
      }

      const resendKey = process.env.RESEND_API_KEY?.trim();
      const fromEmail = process.env.INQUIRY_FROM_EMAIL?.trim();
      const notifyEmail = process.env.INQUIRY_NOTIFY_EMAIL?.trim() || 'whyabdullah143@gmail.com';

      if (!resendKey || !fromEmail) {
        return res.status(200).json({
          delivered: false,
          configured: false,
          reason: 'Email relay is not configured on this server; inquiry remains saved in the database.',
        });
      }

      const safeName = escapeHtml(fullName);
      const safeEmail = escapeHtml(email);
      const safeCompany = escapeHtml(companyName || 'Not provided');
      const safeService = escapeHtml(service);
      const safeBudget = escapeHtml(budget);
      const safeDetails = escapeHtml(details).replace(/\n/g, '<br/>');
      const safeId = escapeHtml(inquiryId || 'n/a');

      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          reply_to: email,
          subject: `New Portfolio Inquiry: ${service} — ${fullName}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a; line-height: 1.6;">
              <h2 style="margin: 0 0 12px;">New Project Inquiry</h2>
              <p><strong>Reference ID:</strong> ${safeId}</p>
              <p><strong>Name:</strong> ${safeName}</p>
              <p><strong>Email:</strong> ${safeEmail}</p>
              <p><strong>Company:</strong> ${safeCompany}</p>
              <p><strong>Service:</strong> ${safeService}</p>
              <p><strong>Estimated Budget:</strong> ${safeBudget}</p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
              <p><strong>Project Details:</strong></p>
              <p>${safeDetails}</p>
            </div>
          `,
        }),
      });

      if (!emailRes.ok) {
        return res.status(502).json({
          delivered: false,
          configured: true,
          reason: 'Email provider rejected the delivery request.',
        });
      }

      return res.status(200).json({
        delivered: true,
        configured: true,
        provider: 'resend',
      });
    } catch {
      return res.status(500).json({
        delivered: false,
        configured: Boolean(process.env.RESEND_API_KEY?.trim() && process.env.INQUIRY_FROM_EMAIL?.trim()),
        reason: 'Unexpected error while attempting email notification.',
      });
    }
  });

  // SEO: dynamic XML sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
