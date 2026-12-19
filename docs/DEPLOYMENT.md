# Enso Curates Deployment Decision

## Public-launch hosting and domain (owner-approved)

- Vercel Hobby remains for development and testing only; it is not the commercial public-launch host.
- Public launch uses Cloudflare Pages/Workers Free for `client/` (Next.js via `@opennextjs/cloudflare` or `vinext`; $0, commercial use allowed, owner-recorded allowance 100,000 Workers requests/day) and an Oracle Cloud Always Free VM for `server/` (Express, Mongoose, Brevo SMTP over port 587; $0, no sleep). Oracle account card identity verification and PM2/Nginx setup are launch prerequisites.
- No paid custom domain is required. Use provider free subdomains such as `*.pages.dev` / `*.workers.dev` for the client.
- Because those domains are public suffixes and the API is separately hosted, keep `COOKIE_DOMAIN` empty. Safari may block cross-site cookies. If shared-cookie login is needed, Cloudflare may proxy `/api/*` to the Oracle API to provide a same-origin path.
- These are owner-approved targets; configure and verify accounts, runtime compatibility, quotas, routing, and security before launch.

## Decision

Deploy the Next.js frontend and Express API as two separate Vercel projects from this repository. Configure the frontend project root as `client/` and the API project root as `server/`. The API is JSON/auth only; serve storefront assets from the frontend `public/` directory and user media from approved external object storage.

## Verified platform facts

These platform facts are based on the official Vercel documentation supplied for this decision:

- Vercel supports zero-configuration Express deployment as one Vercel Function, using Fluid compute by default. Express 5 and ESM (`"type": "module"`) are supported when a recognized entrypoint exports the Express app as default or calls `app.listen(...)`.
- Recognized entrypoint names include `app.*`, `index.*`, `server.*`, and `src/app.*`, `src/index.*`, or `src/server.*`. For a clean serverless entrypoint, export the app as default; do not depend on a persistent listener.
- On Express 5, mount Better Auth at `/api/auth/*splat` as described in [SESSION_SECURITY.md](./SESSION_SECURITY.md). The API should route its JSON and auth requests through the Vercel Function.
- `express.static()` is ignored by Vercel. Static assets belong under `public/**`, in the frontend project, or in external object storage.
- Vercel supports Node.js 26.x (default), 24.x, and 22.x. `server/package.json` declares `"engines": { "node": "22.x" }`, which selects the latest supported 22.x runtime.
- Standard uncompressed function bundle limit is 250 MB; Large Functions beta on Fluid compute can allow up to 5 GB.
- Hobby function maximum duration is 300 seconds. Pro/Enterprise Fluid compute supports up to 800 seconds.
- Default request and response body limit is 4.5 MB; streamed responses are exempt. Large file uploads must go directly to external object storage, not through the Express function.
- Functions are stateless and can scale up/down. Do not rely on local disk or in-memory-only session/rate-limit state. Use MongoDB or an approved external store and external object storage.
- Vercel Functions share 1,024 file descriptors across concurrent executions. Reuse/pool MongoDB/Mongoose connections across invocations.
- Express must handle errors cleanly so unhandled errors do not leave a function in an undefined state.

## Repository facts verified

- `server/package.json` declares Express 5.3.0, ESM mode, Node engine `22.x`, Mongoose, MongoDB, Better Auth, CORS, and rate limiting dependencies.
- `client/package.json` declares the Next.js frontend and its run/build scripts.
- The owner has confirmed two Vercel projects and separate root directories in task 0.1.3; the production URLs are placeholders until the domain decision is resolved.
- The API's static/media approach is consistent with Vercel: API responses are JSON/auth, frontend assets are served by `client/`, and uploads use external object storage as documented in the PRD.

## Cross-project communication

- The client uses `NEXT_PUBLIC_API_URL` as its API base URL. Client requests include credentials when using session cookies.
- The API uses the exact frontend origin in `CLIENT_ORIGIN`; CORS allows credentials and must not use a wildcard or reflect arbitrary origins.
- Better Auth `trustedOrigins`, cookie domain/attributes, and custom Origin/CSRF checks must follow [SESSION_SECURITY.md](./SESSION_SECURITY.md).
- Safari may block third-party cookies across unrelated Vercel domains. Use the selected shared parent domain with subdomains or the documented same-origin frontend proxy fallback.
- Vercel preview origins are not automatically trusted. Preview login is unsupported unless an explicit safe preview allowlist/proxy strategy is configured; never use a broad wildcard.

## Scaffold and dashboard work still required

These are implementation/configuration tasks, not claims that deployment is already wired:

1. Add a server entrypoint under `server/src/` (for example `src/index.js`) exporting the Express app as default for Vercel. Preserve an appropriate local development start path without relying on a persistent Vercel listener.
2. Add `vercel.json` only if routing/build configuration requires it. Otherwise use Vercel's framework detection and recognized Express entrypoint. If configured, ensure `/api/*` and Better Auth `/api/auth/*splat` reach the Express function.
3. In Vercel, configure two projects from the repository with Root Directories `client/` and `server/`; set the API Node version to 22.x or let `engines.node` select it, then confirm `process.version` in the first deployed function.
4. Configure environment variables separately for each project and environment. Client: `NEXT_PUBLIC_API_URL`. API: `PORT` as provided by the platform where applicable, `CLIENT_ORIGIN`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `COOKIE_DOMAIN`, `MONGODB_URI`, and other documented server-side variables. Never expose API secrets in client variables.
5. Implement production-appropriate shared/pool MongoDB connections, persistent rate-limit/session state where required, upload-to-object-storage flow, CORS, `trustedOrigins`, cookie settings, and error handling.
6. Verify deployment bundle size, function timeout, body-size constraints, cold starts, and concurrent connection behavior in the actual Vercel project and plan.

## Scope and status

This document records the deployment model and the supplied official platform constraints. It does not create application code, Vercel configuration, or projects. The Express server scaffold and first deployment must complete the remaining verification items above.
