# Mivora Food & Beverages – Website (frontend + backend)

Requires Node 18+. No npm packages needed.

    npm start            # builds pages, starts server on http://localhost:3000
    ADMIN_TOKEN=yourSecret PORT=8080 npm start

- Pages are generated from `src/` into `public/` (`npm run build`). All figures live in `src/data.js`.
- Forms POST to `/api/forms/:type` and are stored in `data/submissions.json`.
- Admin dashboard: `/admin` (token = ADMIN_TOKEN env var; default `mivora-admin-2026` – change it!). View, set status, delete, export CSV.
- Other APIs: `/api/company`, `/api/products`, `/api/financials`, `/api/health`.
