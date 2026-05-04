# Vonage Video — small browser demo

I put together a minimal Vonage Video (OpenTok) page: connect to a session, publish my camera, and show whoever else joins.

## How to run it (step by step)

1. **Add the credentials file**  
   Before running, copy the `env-config.js` file I shared separately into the `js` folder (final path should be `js/env-config.js`).  
   If you’re reviewing this repo: tokens expire, so ask me if the provided `env-config.js` is stale.

2. **Open the app**  
   Double‑click `index.html` and let it open in your browser.

3. **Allow camera access**  
   When the browser asks, allow the microphone and camera. You should see your published video; anyone else joining the same Vonage session would appear in the subscriber panel.

## What’s in the repo

- `index.html` — loads the Vonage SDK and my scripts  
- `js/app.js` — connect / publish / subscribe  
- `js/env-config.js` — **not committed**; real credentials go here  

## Heads-up on secrets

`env-config.js` is in `.gitignore` so keys don’t get committed. Nothing sensitive belongs in this README.
