/**
 * KCBlendz  ·  Production Server
 * Serves the SPA + REST API
 * Deploy on Railway: railway up
 */
'use strict';

require('dotenv').config();
const express      = require('express');
const helmet       = require('helmet');
const cors         = require('cors');
const rateLimit    = require('express-rate-limit');
const path         = require('path');
const nodemailer   = require('nodemailer');

const app  = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..');   // serve index.html from parent

/* ── Security ─────────────────────────────────────────────── */
app.set('trust proxy', 1);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc:     ["'self'"],
      scriptSrc:      ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      styleSrc:       ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://fonts.gstatic.com"],
      fontSrc:        ["'self'", "https://fonts.gstatic.com"],
      imgSrc:         ["'self'", "data:", "https:"],
      connectSrc:     ["'self'", "https://wa.me"],
      frameSrc:       ["'none'"],
      objectSrc:      ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: false, limit: '16kb' }));

/* ── Rate limiting ────────────────────────────────────────── */
const apiLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});

const orderLimit = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { error: 'Too many orders submitted. Please wait a moment.' },
});

/* ── Static files ─────────────────────────────────────────── */
app.use(express.static(ROOT, {
  maxAge: '1d',
  etag: true,
  lastModified: true,
  setHeaders(res, filePath) {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  },
}));

/* ── Helpers ──────────────────────────────────────────────── */
function sanitise(str, maxLen = 1000) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>'"]/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildMailer() {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/* ── Health check ─────────────────────────────────────────── */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'KCBlendz API', ts: new Date().toISOString() });
});

/* ── POST /api/orders ─────────────────────────────────────── */
app.post('/api/orders', apiLimit, orderLimit, async (req, res) => {
  try {
    const { items, store, total, currency, customer } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item.' });
    }
    if (items.length > 50) {
      return res.status(400).json({ error: 'Too many items in order.' });
    }

    const safeStore    = sanitise(store || 'Unknown', 50);
    const safeCurrency = sanitise(currency || '', 10);
    const safeTotal    = typeof total === 'number' ? total : 0;
    const ref          = 'KCB-' + Date.now().toString(36).toUpperCase();

    const lines = items.map(it => {
      const name  = sanitise(it.name || '', 80);
      const qty   = parseInt(it.qty) || 1;
      const price = typeof it.price === 'number' ? it.price : 0;
      return `• ${qty}x ${name} — ${safeCurrency}${(price * qty).toLocaleString()}`;
    }).join('\n');

    const orderMsg =
      `Hello KCBlendz! New order received.\n\n${lines}\n\nTotal: ${safeCurrency}${safeTotal.toLocaleString()}\nStore: ${safeStore}\nRef: ${ref}\n\nPlease confirm and arrange delivery.`;

    // Send email notification if configured
    const mailer = buildMailer();
    if (mailer && process.env.NOTIFY_EMAIL) {
      await mailer.sendMail({
        from: `"KCBlendz Orders" <${process.env.SMTP_USER}>`,
        to: process.env.NOTIFY_EMAIL,
        subject: `New Order ${ref} — ${safeStore}`,
        text: orderMsg,
        html: `<pre style="font-family:monospace;white-space:pre-wrap">${orderMsg}</pre>`,
      });
    }

    res.json({
      success: true,
      ref,
      whatsappUrl: `https://wa.me/${process.env.OWNER_WA || '2348024655191'}?text=${encodeURIComponent(orderMsg)}`,
    });
  } catch (err) {
    console.error('Order error:', err.message);
    res.status(500).json({ error: 'Order could not be processed. Please try again.' });
  }
});

/* ── POST /api/contact ────────────────────────────────────── */
app.post('/api/contact', apiLimit, async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const safeName    = sanitise(name, 80);
    const safeEmail   = sanitise(email, 120);
    const safeMessage = sanitise(message, 2000);

    const text = `Contact form submission\n\nName: ${safeName}\nEmail: ${safeEmail}\n\nMessage:\n${safeMessage}`;

    const mailer = buildMailer();
    if (mailer && process.env.NOTIFY_EMAIL) {
      await mailer.sendMail({
        from: `"KCBlendz Contact" <${process.env.SMTP_USER}>`,
        to: process.env.NOTIFY_EMAIL,
        replyTo: safeEmail,
        subject: `Contact: ${safeName}`,
        text,
      });
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Contact error:', err.message);
    res.status(500).json({ error: 'Message could not be sent. Please try WhatsApp.' });
  }
});

/* ── SPA fallback ─────────────────────────────────────────── */
app.get('*', (req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

/* ── 404 / Error handlers ─────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

/* ── Start ────────────────────────────────────────────────── */
app.listen(PORT, '0.0.0.0', () => {
  console.log(`KCBlendz server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
