# MediSlot — Clinic appointment booking
React/Vite + Express + MongoDB. Set B, ITUE301.

## Run locally (PowerShell)
Backend terminal: `cd backend`, `Copy-Item .env.example .env`, edit `.env` with a random JWT secret and a private SEED_DOCTOR_PASSWORD. `npm install`, `npm run seed`, `npm start`. MongoDB service must be running. Doctor login: doctor@medislot.example with your seed password. Register patient through UI.
Frontend terminal: `cd frontend`, `Copy-Item .env.example .env`, `npm install`, `npm run dev`. Open http://localhost:5173. API http://localhost:5000/api/v1. Health http://localhost:5000/health.

## Richardson maturity
Level 2: distinct resource URLs, HTTP methods and meaningful HTTP status codes. No hypermedia links (level 3).

## Bundle evidence (fill from real builds)
| Build | Main JS raw size | DoctorPanel chunk |
|---|---|---|
| Eager baseline | pending | pending |
| Lazy final | pending | pending |
Use `npm run build` for both versions: first temporarily replace lazy declaration in main.jsx with `import DoctorPanel from './pages/DoctorPanel';`, build and record output; restore lazy declaration and build again. Screenshot final output. Use `npm run preview`, login as patient, open DevTools Network Slow 3G, clear network, sign out and login as doctor; capture DoctorPanel chunk. Ensure Disable cache is checked. Use preview port 4173 in CLIENT_ORIGIN (comma-separated) and restart backend.

## Cache timing (Postman actual measurements)
| Trial | MISS ms | HIT ms |
|---|---:|---:|
| 1 | pending | pending |
| 2 | pending | pending |
| 3 | pending | pending |
| Average | pending | pending |
For each trial toggle a doctor with doctor token, GET doctors (MISS), GET again (HIT). Restore original availability afterward. Interpret actual averages: cache avoids MongoDB reads, but measured network latency may vary.

## Scaling analysis
Each instance has its own node-cache, so invalidation is not shared; replace with Redis and coordinated invalidation.
In-process events are lost on crashes and not shared; use a durable queue and independent workers with idempotent processing.
A find-before-insert clash check alone races across instances; this implementation adds a partial unique MongoDB index for non-cancelled slots, mapping duplicate key to 409.
Shared database/cache/queue and JWT verification support stateless API instances behind a load balancer.

## Deployment
Render backend root backend, build npm install, start npm start; configure MONGO_URI, JWT_SECRET, CLIENT_ORIGIN (Vercel URL). Vercel root frontend, VITE_API_URL=https://YOUR-RENDER-HOST/api/v1. Atlas allow access from backend, create least-privilege database user. Seed Atlas using local backend with Atlas URI temporarily in private .env, then restore local URI. Never commit credentials. Doctor role is clinic-wide per exam's role-only model; production needs doctor-to-user mapping and scoped access.

## Verification status
Backend JavaScript syntax checked. Dependencies unavailable in offline build environment; live integration, frontend build and evidence must be verified locally. No fabricated measurements.
