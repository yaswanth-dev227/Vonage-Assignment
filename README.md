# Vonage Video — small browser demo

I put together a minimal Vonage Video (OpenTok) page: connect to a session, publish my camera, and show whoever else joins.

## How to run it (step by step)

1. **Paste credentials into `js/env-config.js`**  
   This repo includes `js/env-config.js` but I’m committing it with **blank credentials**. Before running, open `js/env-config.js` and paste your **Application ID**, **Session ID**, and **JWT** into the three `window.VONAGE_*` strings.  
   Tokens expire, so if you’re reviewing and the JWT is stale, let me know and I’ll share a fresh one.

2. **Open the app**  
   Double‑click `index.html` and let it open in your browser.

3. **Allow camera access**  
   When the browser asks, allow the microphone and camera. You should see your published video; anyone else joining the same Vonage session would appear in the subscriber panel.

## What’s in the repo

- `index.html` — loads the Vonage SDK and my scripts  
- `js/app.js` — connect / publish / subscribe  
- `js/env-config.js` — credentials file (committed with blanks)

## Heads-up on secrets

I’m intentionally committing `js/env-config.js` with **blank values** so no secrets are in the repo. Nothing sensitive belongs in this README.
