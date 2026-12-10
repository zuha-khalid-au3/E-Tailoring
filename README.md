# E-Tailoring

A React Native/Expo prototype for made-to-measure clothing. The project now includes a runnable local API, a simple authentication flow, measurement-profile contracts, and draft order endpoints.

## Run locally

Install dependencies:

```bash
cd server && npm ci
cd ../client && npm ci
```

Start the API:

```bash
cd server
npm run dev
```

The API runs at `http://localhost:4000`. Verify it with `curl http://localhost:4000/health`.

Start Expo in another terminal:

```bash
cd client
npm start
```

The backend uses in-memory development storage when `MONGODB_URI` is absent. Set `MONGODB_URI` and `JWT_SECRET` in `server/.env` before using it beyond local testing.

## Measurement path

The current API intentionally stores a validated measurement profile. It does not claim to infer accurate measurements from one photo. The intended next adapter is a two-photo open-source pipeline using pose validation, segmentation, a 3D body model, and SMPL anthropometry, with manual correction and confidence scores.

`POST /api/measurements` accepts `heightCm` plus optional `neckCm`, `shoulderCm`, `chestCm`, `waistCm`, `hipCm`, `sleeveCm`, and `inseamCm`. It also records `source` and `confidence` so an open-source or enterprise provider can be added without changing the order contract.

## Current limits

This is a revival baseline, not a production commerce backend. Authentication, orders, and profiles use memory unless MongoDB persistence is configured. Payments, image storage, AI inference, manufacturing integration, and shipment tracking remain to be implemented after the measurement pilot is validated against tape measurements and garment alteration rates.
