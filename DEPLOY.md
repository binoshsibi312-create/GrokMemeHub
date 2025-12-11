# Deployment quick guide

This document summarizes steps to deploy the GrokMemeHub frontend and backend.

1) Create a GitHub repository and push this project to `main`.

2) Frontend (Vercel recommended)
  - Connect Vercel to the GitHub repo and select the `frontend` folder as the project root.
  - Build command: `npm run build`
  - Output directory: `build`
  - Environment: none required for static site, but `REACT_APP_API_URL` can be set to your backend URL.

3) Backend (Render recommended)
  - Create a Web Service on Render and connect GitHub repo.
  - Build command: `npm install`
  - Start command: `npm run start`
  - Set environment variables: `JWT_SECRET`, `DATABASE_URL` (or DB_HOST/DB_USER/DB_PASS/DB_NAME/DB_PORT), `NODE_ENV=production`.
  - Use a managed MySQL and import `backend/database.sql` into it.

4) Alternative: use Docker
  - Build and push Docker images for `frontend` and `backend` (Dockerfiles included).
  - A `docker-compose.yml` is provided for local testing.
