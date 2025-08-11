Modwix Premium — Static HTML frontend (premium design)
====================================================

This package is a polished, production-looking static frontend for Modwix.
It is intentionally built with vanilla HTML/CSS/JS (Tailwind via CDN) so it can be
deployed quickly as a static site or integrated into any existing app.

Files:
- index.html         : main app
- style.css          : extra polish
- app.js             : vanilla JS interactions and placeholders

Notes:
- This front-end is a UI shell. For full functionality (train/upload/export), wire it to
  a backend with endpoints:
    POST  /upload-dataset
    POST  /start-train
    GET   /jobs
    GET   /jobs/{job_id}/logs
    POST  /validate-license

- The app includes placeholders for license checks and export buttons. Replace with real API calls.
- To run locally: open index.html in a browser or serve with a static server:
    python -m http.server 8000

- I can now:
  - Add a simple FastAPI license-check backend and docker-compose
  - Convert to a React/Vite app with TypeScript
  - Add SSO and Stripe integration

