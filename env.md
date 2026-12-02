# Environment variables (Vite)

## 1. Shared dev defaults: `.env.development` (committed)

```bash
# Shared dev defaults (committed).
# To use the real backend locally, create .env.development.local (gitignored)
# with VITE_ENABLE_MOCKS=false

# Start MSW in the browser so API calls return mock data
VITE_ENABLE_MOCKS=true
```

## 2. Personal overrides: `.env.development.local` (gitignored)

```bash
# I'm working with the backend dev today, use the real API
VITE_ENABLE_MOCKS=false
VITE_API_URL=http://192.168.1.20:3001/api
```

This only changes things on your machine. Nobody else is affected.

**In short:** use `.env` for the team's defaults and `.env.local` for your personal overrides. Most of the time you'll only use `.env.local` when you want something different from the team.

## 3. What can go in a `VITE_` variable

Only variables that start with `VITE_` reach your code. Vite copies their values into the JavaScript bundle, so anyone can read them in the browser's DevTools.

- ✅ **Fine:** `VITE_API_URL`, `VITE_ENABLE_MOCKS`, and public keys (such as a Google Maps browser key or a Stripe publishable key).
- ❌ **Never:** database passwords, secret API keys, private tokens. Adding `.local` or using `.gitignore` doesn't help, because the value still ends up in the bundle. Secrets belong on the backend.

## 4. How the frontend handles secrets

A frontend can't keep a secret. Everything the browser downloads (JavaScript, env values, network requests) can be read by anyone in DevTools. So secrets never go in the frontend. The backend holds them and does the work that needs them.

### The main pattern: the backend talks to the third-party service

```
❌ Browser ──(secret key)──→ Stripe / OpenAI / DB
   The key is in the bundle, so anyone can copy it and use your account.

✅ Browser ──→ Your backend ──(secret key)──→ Stripe / OpenAI / DB
               The key stays on the server and the browser never sees it.
```

For example, instead of calling OpenAI from React:

```ts
// ❌ Frontend: key visible to everyone
fetch('https://api.openai.com/v1/...', {
  headers: { Authorization: `Bearer ${import.meta.env.VITE_OPENAI_KEY}` },
});

// ✅ Frontend calls your own API
fetch(`${API_URL}/summarize`, { method: 'POST', body: JSON.stringify({ text }) });
```

```ts
// ✅ Backend (Node/Express): the key comes from the server's env and never reaches the browser
app.post('/api/summarize', async (req, res) => {
  const result = await fetch('https://api.openai.com/v1/...', {
    headers: { Authorization: `Bearer ${process.env.OPENAI_KEY}` },
  });
  res.json(await result.json());
});
```

If you don't have a backend, a **serverless function** works the same way. Vercel/Netlify functions, Cloudflare Workers or AWS Lambda can hold the key and do the call for you.

### User login tokens

After a user logs in, the frontend does hold a token, but only that user's own token and with an expiry:

- **Best option:** an `httpOnly`, `Secure`, `SameSite` cookie set by the backend. JavaScript can't read it, so a cross-site scripting (XSS) attack can't steal it.
- **Common but weaker:** a token in `localStorage`. JavaScript can read it, so any XSS bug exposes it. If you use this, keep tokens short-lived.
- Don't store passwords, and don't keep long-lived tokens in the browser.

### What doesn't hide a secret

- ❌ Putting it in `.env.local` or `.gitignore`. That keeps it out of git, but the build still copies it into the bundle.
- ❌ Obfuscating or base64-encoding it. That's trivial to undo.
- ❌ "It's only in a minified file." People search bundles for keys all the time.
- ❌ Hiding it in a request header. It shows up in the DevTools Network tab.

## 5. For this project

`VITE_ENABLE_MOCKS` and the API URL are public settings, so they're fine where they are. If you later need something secret (an email service, payments, an AI API), add an endpoint to your backend at `localhost:3001`. The frontend calls that endpoint, and the backend keeps the key in its own `.env`, which is the one that must be gitignored. With the MSW setup, you can mock that endpoint in a handler until the backend is ready.
