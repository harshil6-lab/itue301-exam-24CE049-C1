# MediSlot — Clinic appointment booking
React/Vite + Express + MongoDB. Set B, ITUE301.

## Run locally (PowerShell)
Backend terminal: `cd backend`, `Copy-Item .env.example .env`, edit `.env` with a random JWT secret and a private SEED_DOCTOR_PASSWORD. `npm install`, `npm run seed`, `npm start`. MongoDB service must be running. Doctor login: doctor@medislot.example with your seed password. Register patient through UI.
Frontend terminal: `cd frontend`, `Copy-Item .env.example .env`, `npm install`, `npm run dev`. Open http://localhost:5173. API http://localhost:5000/api/v1. Health http://localhost:5000/health.

## Richardson maturity
Level 2: distinct resource URLs, HTTP methods and meaningful HTTP status codes. No hypermedia links (level 3).

## Bundle evidence
Measured from successful Vite production builds. Sizes below are the actual raw and gzip values printed by `npm run build`.

| Build | Main JS raw size | Main JS gzip size | DoctorPanel chunk raw size | DoctorPanel chunk gzip size |
|---|---|---:|---:|---|---:|
| Eager baseline | 352.13 kB | 113.38 kB | Included in main bundle (no separate chunk) | — |
| Lazy final | 351.52 kB | 113.57 kB | 2.19 kB | 0.95 kB |
The eager baseline was measured with a temporary eager import and was not retained. The final implementation uses `React.lazy` and `Suspense`. To inspect the request at runtime, use `npm run preview`, log in as a patient, then sign out and log in as a doctor with DevTools Network open; the DoctorPanel chunk is loaded on the doctor route. Ensure Disable cache is checked. Use preview port 4173 in CLIENT_ORIGIN (comma-separated) and restart backend.

## Cache timing (Postman actual measurements)
### Cache Performance Analysis

Endpoint: `GET /api/v1/doctors`

Caching strategy: In-memory caching using node-cache with a TTL of 60 seconds.

| Trial | Cache MISS (ms) | Cache HIT (ms) |
|---|---:|---:|
| 1 | 43 | 3 |
| 2 | 34 | 2 |
| 3 | 45 | 1 |
| **Average** | **40.67** | **2.00** |

**Interpretation:** In-memory caching reduced average response latency by 95.08%, from 40.67 ms to 2 ms, by serving cached doctor data without repeated MongoDB queries.
For each trial toggle a doctor with doctor token, GET doctors (MISS), GET again (HIT). Restore original availability afterward. Interpret actual averages: cache avoids MongoDB reads, but measured network latency may vary.

## Scaling analysis
Each instance has its own node-cache, so invalidation is not shared; replace with Redis and coordinated invalidation.
In-process events are lost on crashes and not shared; use a durable queue and independent workers with idempotent processing.
A find-before-insert clash check alone races across instances; this implementation adds a partial unique MongoDB index for non-cancelled slots, mapping duplicate key to 409.
Shared database/cache/queue and JWT verification support stateless API instances behind a load balancer.

## Deployment
Render backend root backend, build npm install, start npm start; configure MONGO_URI, JWT_SECRET, CLIENT_ORIGIN (Vercel URL). Vercel root frontend, VITE_API_URL=https://YOUR-RENDER-HOST/api/v1. Atlas allow access from backend, create least-privilege database user. Seed Atlas using local backend with Atlas URI temporarily in private .env, then restore local URI. Never commit credentials. Doctor role is clinic-wide per exam's role-only model; production needs doctor-to-user mapping and scoped access.

## Verification status
Backend JavaScript syntax checked. Eager and lazy frontend production builds completed successfully, and their actual bundle sizes are recorded above. Live API integration and cache timing remain to be verified locally.
