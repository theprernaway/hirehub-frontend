# HireHub Frontend

Minimal React (Vite) frontend for HireHub. Talks to the Spring Boot backend via REST + JWT.

## Run locally

```bash
npm install
npm run dev
```

By default it points at `http://localhost:8080` (your local backend). To point it elsewhere,
create a `.env` file (copy `.env.example`):

```
VITE_API_URL=http://localhost:8080
```

## What's included

- Public job browsing + search (no login needed)
- Register / login (Employer or Jobseeker)
- Employer: post jobs, view own postings, view applicants, shortlist/hire/reject
- Jobseeker: apply to jobs, view own applications, withdraw

No routing library, no UI kit, no state management library — just React state and `fetch`,
kept intentionally small.

## Deploy to Vercel

1. Push this folder to GitHub (as its own repo, or a subfolder of a monorepo).
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. If it's a subfolder, set **Root Directory** to `hirehub-frontend`.
4. Vercel auto-detects Vite. Framework preset: **Vite**. Build command: `npm run build`.
   Output directory: `dist`.
5. Add an environment variable:
   - `VITE_API_URL` = your deployed backend URL (e.g. `https://hirehub-api.onrender.com`)
6. Deploy. You'll get a live URL like `https://hirehub.vercel.app`.

## One important backend step

Your Spring Boot backend needs to allow requests from your Vercel domain (CORS). See the
`CORS_SETUP.md` note included alongside the backend project — add your Vercel URL there
before deploying, or the frontend will get blocked by the browser even though the API works fine.
# hirehub-frontend
