# LOFT Upwork OAuth Starter

Minimal deployable Node.js application for the LOFT internal Upwork integration.

## Callback URL

Use this as the intended production callback:

https://upwork.leapoffaithtech.com/api/upwork/callback

The callback URL must match the URL configured for the Upwork application.

## Local setup

1. Install Node.js 20+.
2. Copy `.env.example` to `.env`.
3. Add the Upwork client ID and secret when available.
4. Run:

```bash
npm install
npm start
```

Open:

http://localhost:3000

## Cloudways

Cloudways currently supports Node.js deployment for selected users. You can deploy this repository from GitHub, set the Node version, add environment variables, and attach a custom domain.

Recommended:
- Node 20 or newer
- Start command: `npm start`
- Port: `3000` (or the port Cloudways provides)
- Custom domain: `upwork.leapoffaithtech.com`
- HTTPS enabled

## DNS

Create the DNS record required by your Cloudways application. Use the exact IP/CNAME shown by Cloudways rather than guessing it.

## Security

Never commit `.env`, the Upwork client secret, access tokens, or refresh tokens to Git.
