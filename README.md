# KCBlendz — Production Website

Premium health & wellness e-commerce platform. Smoothies, sorbets, fruit salads, wellness shots.

## Structure

```
kcblendz-v2/
├── index.html              ← SPA frontend (served by Express)
├── assets/
│   ├── css/app.css         ← Complete glass design system
│   └── js/app.js           ← All data + app logic
├── server/
│   ├── server.js           ← Express server
│   └── package.json        ← Dependencies
├── railway.toml            ← Railway deployment config
└── .env.example            ← Environment variables template
```

## Deploy to Railway

### 1. Create account
Go to [railway.app](https://railway.app) and sign in with GitHub.

### 2. New project from GitHub
- Push this repo to GitHub
- In Railway: **New Project → Deploy from GitHub repo**
- Select your repository

### 3. Set environment variables
In Railway dashboard → your service → **Variables**:

| Variable     | Value                         |
|-------------|-------------------------------|
| `NODE_ENV`  | `production`                  |
| `OWNER_WA`  | `2348024655191`               |
| `PORT`      | Leave blank (Railway sets it) |

Optional email notifications:
| Variable       | Value                    |
|---------------|--------------------------|
| `SMTP_HOST`   | `smtp.gmail.com`         |
| `SMTP_PORT`   | `587`                    |
| `SMTP_USER`   | your Gmail address       |
| `SMTP_PASS`   | Gmail app password       |
| `NOTIFY_EMAIL`| email for order alerts   |

### 4. Deploy
Railway auto-detects `railway.toml` and deploys. Your site will be live at `https://your-project.up.railway.app`.

## Local Development

```bash
cd server
npm install
cp ../.env.example .env
# edit .env with your values
node server.js
# → http://localhost:3000
```

## Features

- **3 Stores**: Mauritius (Rs), Nigeria (₦), Global ($)
- **37 Mauritius products** across 4 smoothie categories + sorbets, salads, shots, packs
- **Custom Smoothie Builder**: 4-step modal, 12 fruits, 10 boosters, 3 sizes
- **Subscription Plans**: Seed / Bloom / Flourish with WhatsApp onboarding
- **WhatsApp Checkout**: Orders sent with reference code
- **Contact Form**: Sends inquiry via WhatsApp
- **Wellness Hub**: Articles on nutrition and lifestyle
- **Cart**: Persistent localStorage, full CRUD, fly animation
- **iOS 26 Glass Design**: Dark forest aesthetic, liquid glass cards
- **Motion Design**: Scroll reveals, spring animations, fly-to-cart

## API Endpoints

| Method | Path           | Description               |
|--------|---------------|---------------------------|
| GET    | `/api/health`  | Railway health check      |
| POST   | `/api/orders`  | Submit order (email alert)|
| POST   | `/api/contact` | Contact form submission   |

## Contact
- Phone: +234 802 465 5191
- WhatsApp: wa.me/2348024655191
- Location: Kitchen 2 Kongo, Mauritius
