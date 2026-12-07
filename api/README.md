# Server functions

Empty on purpose. Add a function only when a source needs a secret key or blocks browser calls.

- One file per source, for example `api/rates.ts`, which Vercel serves at `/api/rates`.
- Read the key from an env var set in Vercel. Never prefix it with `VITE_`, and never return it.
- Allow only the parameters the dashboard needs. Do not build a proxy that forwards any URL.
- Set cache headers, so visitors do not spend the upstream quota.
- Point a `jsonSource` `url` at the function.
- `npm run dev` does not run functions. Use `vercel dev`.
- Record the function and its env var names in `docs/DISCLOSURES.md`.
