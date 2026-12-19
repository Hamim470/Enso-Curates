# Free-Tier and Open-Source Policy

## Goal

Development and testing for Enso Curates must cost $0. Use only the approved free plans and open-source packages listed here. Do not introduce, configure, or assume a paid service, package, API, plan, or upgrade without asking the project owner first.

## Approved development/testing stack

| Area | Approved choice | Cost rule |
|---|---|---|
| Frontend and API hosting | Vercel Hobby for development/testing; Cloudflare Pages/Workers Free for commercial client launch and Oracle Cloud Always Free VM for the API | Public launch is owner-approved at $0; observe provider limits and setup requirements. |
| Database | MongoDB Atlas M0 Free | Stay within the owner-provided limits below. |
| Email | Nodemailer (open-source package) with the currently approved SMTP choice in project decisions | No paid SMTP plan without approval; verify provider quota before use. |
| Image/PDF storage | Cloudinary Free | Stay within the owner-provided credit limit and upload restrictions. |
| Application packages | Existing packages in `client/package.json` and `server/package.json`, and future packages only after checking license and cost | Prefer open-source licenses; ask before adding or upgrading dependencies, and never select a paid package/API without approval. |
| Payments | No online payment integration in the free build; COD/contact-to-order only | SSLCOMMERZ live use is conditional and requires separate approval/account readiness; do not activate it as part of free development. |

The currently installed package inventory includes Next.js, React, Tailwind CSS/Turbopack, ESLint, Express, Better Auth, MongoDB driver, Mongoose, Nodemailer, CORS, Helmet, dotenv, and express-rate-limit. Package versions are pinned in the client/server manifests. Before adding or upgrading a package, inspect its license and ensure it can be used at no cost; the manifest alone does not prove its license or any hosted-service plan terms.

## Free-tier limits to respect

- MongoDB Atlas Free (M0): owner-provided maximum 0.5 GB storage and 100 operations/second. Monitor Atlas Cluster Metrics and Alerts. Keep development/demo fixtures compact, avoid unindexed collection scans, paginate and cap queries, and reuse pooled connections.
- Brevo Free SMTP: owner-provided maximum 300 emails/day. Monitor the Brevo Transactional/SMTP dashboard and daily send counts. Rate-limit OTP and other mail delivery. Do not run automated test loops that send real messages; use mocks or a no-send mode for unit/integration tests.
- Cloudinary Free: owner-provided maximum 25 credits/month, shared across storage, bandwidth, and transformations. Monitor the Cloudinary Usage/Credits dashboard. Compress/resize images before upload, avoid unnecessary transformation variants during development, and clean up unused test assets.
- Vercel Hobby: development/testing only. Respect the current project deployment constraints: 250 MB standard uncompressed function bundle, 300-second Hobby function duration, and 4.5 MB request/response body limit (streamed responses exempt). Send larger uploads directly to approved external object storage. Functions are stateless; do not depend on local disk or in-memory-only sessions/rate limits.
- Re-check provider limits and terms before implementation if they may have changed. Do not exceed a free limit by silently upgrading a plan.

## Usage monitoring and escalation

- Check current usage in each provider dashboard at least weekly during active development and before a release/deployment. Record the check date, usage, limit, and any unusual trend in the project’s operations notes; do not record credentials.
- Treat approximately 75% of a quota as a warning and 80% as an escalation threshold. At either threshold, pause avoidable usage (especially real emails, transformations, and bulk database work), notify the owner, and estimate remaining usage. Do not enable a paid plan, add-on, or upgrade without the owner's explicit permission.
- If a free limit is reached or likely to be exceeded, stop the affected activity and ask the owner for direction. Never silently fall back to a paid service or incur usage charges.

## Mandatory approval rule

Never add, configure, recommend as selected, or switch to a paid service, paid package, paid API, or paid-plan upgrade without first asking the project owner and receiving approval. If a feature cannot fit the approved free stack/limits, pause that dependent work and ask. Do not use a paid trial as a substitute for a free plan.

## Environments and secrets

Keep local, preview, and production settings separate. Store credentials only in environment settings or ignored local `.env` files; never commit or print secrets. Vercel Hobby remains development/testing only. Public launch is approved on Cloudflare Pages/Workers Free (`client/`) and Oracle Cloud Always Free VM (`server/`); Oracle requires card identity verification and PM2/Nginx setup. Provider free subdomains are approved; no paid custom domain is required.

The owner reconfirmed soft-launch sufficiency: MongoDB Atlas M0 0.5 GB and 100 operations/second; Brevo Free 300 emails/day; Cloudinary Free 25 credits/month. Monitor at 75% warning / 80% escalation thresholds and obtain explicit owner approval before any paid upgrade.

## Scope

This document records the cost policy and owner-provided limits; it does not guarantee provider eligibility, current quota availability, or commercial suitability. Confirm current terms before deployment or launch.
