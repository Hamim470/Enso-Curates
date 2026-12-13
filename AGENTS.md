# Enso Curates â€” AI Agent Instructions

## 1. Project overview

Enso Curates is a responsive e-commerce and family-content platform for infant, baby, and childrenâ€™s products. It includes shopping, parenting articles, videos, genuine reviews, complaint and returns/refunds workflows, and staff administration.

**Source of truth:** [PRD.md](./PRD.md) defines product requirements. [TASKS.md](./TASKS.md) defines the work order, open blockers, and completion gates. Read both before starting a feature. Do not repeat or replace their requirements here.

## 2. Proposed technology stack

The versions below are requested targets, not confirmed installed versions. The repository currently contains `client/` and `server/` directories, but no package manifests or source/config files were found during inspection. Actual package versions and commands are therefore **TO CONFIRM**.

| Area | Tool | Purpose |
|---|---|---|
| Frontend framework | Next.js 16.4.2 App Router, React 19, Turbopack | Storefront and staff UI |
| Language | JavaScript ES6+ only | Application code; TypeScript is not allowed |
| Shared contracts | JSDoc | Document JavaScript API contracts and shared data shapes |
| Styling | Tailwind CSS and `@tailwindcss/turbopack` | Responsive styling |
| Animation | Motion (`motion/react`) or Framer Motion | UI animation where useful and accessible |
| Authentication | Better Auth | Email/password, sessions, and API tokens |
| Authorization | Custom `requireRole` middleware or equivalent | Server-side staff role control |
| Backend | Node.js and Express REST API | Application API |
| Database | MongoDB and Mongoose | Persistent application data |
| Email | Nodemailer over SMTP; Gmail SMTP for development/testing, production provider TO CONFIRM | OTP and transactional email |
| Hosting/deployment | Vercel and Vercel CLI | Frontend/API hosting and deployment where runtime allows |

Do not upgrade, add, or replace packages without asking the project owner. If `package.json` or lockfiles are added later, inspect their actual versions first and update this file with confirmed versions plus any differences from this proposed stack.

## 2.1 Free-only development and testing

- The project must be built and tested at no cost using free and open-source tools and free plans only.
- Do not add a paid service, paid package, paid API, or paid plan. If a task appears to require one, stop and ask the project owner first.
- Approved free services: Vercel Hobby for development/testing only, MongoDB Atlas Free cluster, Gmail SMTP for development/testing, and Cloudinary free plan. Re-decide the production email provider before public launch; use a transactional provider with a verified domain.
- Respect owner-provided free-plan limits for MongoDB Atlas (0.5 GB and 100 operations/second) and Cloudinary (25 credits/month); re-confirm current limits before implementation if plans change. Gmail sending limits must be checked and respected; do not assume a fixed allowance.
- Keep database/storage usage small. Compress and resize images, enforce upload limits, paginate lists, and cap query results.
- Rate-limit email/OTP delivery per user and destination so one user cannot exhaust the daily email allowance.
- Online checkout and payment processing are excluded from the free build. Feature 5 is deferred. Implement only approved cash-on-delivery or contact-to-order behavior; do not add a payment gateway.
- Vercel Hobby is for development/testing only under this project instruction. Public-launch hosting and domain decisions remain open; do not assume Hobby is approved for commercial production.

## 3. Repository structure

Confirmed root entries:

```text
.
â”œâ”€â”€ client/       # Directory exists; contents/configuration TO CONFIRM
â”œâ”€â”€ server/       # Directory exists; contents/configuration TO CONFIRM
â”œâ”€â”€ PRD.md        # Product requirements
â”œâ”€â”€ TASKS.md      # Work breakdown and feature order
â””â”€â”€ AGENTS.md     # Agent instructions
```

No files were found inside `client/` or `server/` during inspection. Do not assume they already contain a Next.js app, Express app, package manifest, or any particular subfolder. Update this section after those structures are created or discovered.

## 4. Commands

No package manifests, lockfiles, or project scripts are currently present. Commands below are **TO CONFIRM** and must be updated when actual scripts are available. Do not invent scripts or package-manager choices.

| Action | Command |
|---|---|
| Install dependencies | **TO CONFIRM** â€” package manager and manifest not present |
| Run frontend | **TO CONFIRM** â€” inspect `client/package.json` when present |
| Run API | **TO CONFIRM** â€” inspect `server/package.json` when present |
| Build | **TO CONFIRM** â€” inspect available build scripts |
| Lint | **TO CONFIRM** â€” inspect ESLint/config and package scripts |
| Test | **TO CONFIRM** â€” inspect test scripts and installed test tools |
| Deploy | **TO CONFIRM** â€” inspect Vercel project/config and deployment scripts |

Use existing scripts/configuration when they appear. Do not add packages or scripts without approval.

## 5. Environment variables

Names below are proposed examples based on the PRD and requested stack; actual usage is **TO CONFIRM** when the application/API is implemented. Never place real values in this file.

- `MONGODB_URI`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `API_BASE_URL`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- All email settings, including provider host and sender identity, must come from environment variables. Do not hard-code provider names, email addresses, or credentials in application code. Switching SMTP providers must not require application-code changes.
- Cloudinary credentials/settings: **TO CONFIRM** when implementation needs them; keep server-side secrets private.
- `SSLCOMMERZ_STORE_ID` (sandbox only until merchant approval)
- `SSLCOMMERZ_STORE_PASSWORD` (sandbox only until merchant approval)
- `SSLCOMMERZ_IS_LIVE`
- `PUBLIC_BASE_URL` (return and notification URLs)

Keep `.env.example` updated with variable names and safe placeholders only. Never commit `.env` files, credentials, tokens, OTPs, or production secrets. Secrets must remain server-side and must never be exposed to browser bundles.

## 6. Required feature workflow

- Work on **one feature at a time**, following the order in TASKS.md.
- Before work, read that featureâ€™s section in TASKS.md and the matching requirements in PRD.md.
- For every feature, work in this order: **1) Frontend, 2) matching Backend, 3) connect and test together, 4) fix and close.**
- Temporary sample data may be used while building the frontend if its backend is not ready. Clearly label it and remove it from the completed flow when the real API is connected.
- Do not start the next feature until all F, B, and T tasks for the current feature are complete and the completion gate passes.
- After finishing a task, update its checkbox in TASKS.md. Do not mark blocked or unverified work done.
- If a task depends on an open `[!]` decision, stop that dependent work and ask the project owner. Continue only independent work that does not rely on that decision.
- Do not skip the integrated test/fix stage or move all backend work until after every frontend page is built.

## 7. Frontend rules

- Use the Next.js App Router. Use Server Components by default; add `"use client"` only for state, effects, event handlers, or browser APIs that require it.
- Use JavaScript ES6+ only. Do not create TypeScript files or add TypeScript. Document shared contracts with JSDoc.
- Use Tailwind for styling and reusable components. Design mobile-first and verify mobile, tablet, and desktop layouts.
- Provide loading, empty, error, success, unavailable, and not-found states where applicable to each page/flow.
- Use semantic HTML, accessible labels, keyboard-operable controls, visible focus, sufficient contrast, meaningful alt text, and reduced-motion support.
- Keep the main navigation horizontal and sticky. Preserve the exact order and wording in PRD.md Â§4.1: Home, Products, Offers/Discount, Trending, Infant, Baby, Boys, Girls, Special Child, Videos, About Us., Contact.
- Do not introduce a permanent side navigation in place of the main navbar.
- Temporary sample data must be clearly identified and removed when the backend is connected.

## 8. Backend and API rules

- Use Express REST APIs with a consistent JSON success/error format and appropriate HTTP status codes. Exact response schema is **TO CONFIRM** until established in the codebase.
- Validate and sanitize all input on the server. Client-side validation is for usability, not security.
- Use Mongoose models with validation and indexes where needed; discuss breaking schema changes with the project owner first.
- Enforce authentication, role checks, and resource-level authorization on the server for every protected route. Hiding UI controls is not security.
- Keep secrets server-side. Never return secrets or privileged data to the browser.
- Rate-limit OTP, case-status lookup, submissions, and other sensitive endpoints.
- Keep customer data private. A complaint/return reference alone must not expose case details.
- Do not expose internal notes in customer-facing responses.
- Handle email-send failure without losing a complaint or return request.

## 9. Security, privacy, and content trust

- Email OTPs must be short-lived, single-use, rate-limited, securely stored as a verifier/hash (never plaintext), never logged, and protected against account/email enumeration.
- Do not log passwords, OTPs, tokens, SMTP secrets, or unnecessary personal data.
- Store image/PDF uploads in Cloudinary Free; MongoDB stores only URL and public ID. Allow JPG, PNG, WebP images; allow PDF only for complaints. Reject SVG, GIF, videos, and other files.
- Enforce product images: max 6, 5 MB each; review photos: max 3, 3 MB each; complaint files: max 3, 5 MB each; return photos: max 4, 5 MB each; max 15 MB total per submission and 25 megapixels per image.
- Use server-signed uploads, validate the real file type/size/count on the server, and rate-limit upload endpoints. Complaint/return files must use authenticated/private delivery, never public links. Release 1 video content is YouTube embeds only; no video uploads.
- Do not disclose another customerâ€™s case, order, attachment, or contact information.
- Never fabricate reviews. Show â€œVerified purchaseâ€ only from trusted qualifying order data.
- Show â€œExpert-reviewedâ€ only when reviewer credentials and a review record exist.
- Keep Best Sellers curated and labeled as such until actual sales data is connected.
- Do not invent return/refund policies, prices, About Us facts, providers, or other business rules. Ask the owner when required details are missing.

## 10. Authentication notes

- Use Better Auth sessions and the approved role model; exact role definitions remain **TO CONFIRM** in TASKS.md.
- If frontend and API are deployed separately, confirm how Express validates Better Auth sessions before implementing protected routes.
- **Open question:** when the owner says â€œGmail,â€ do they mean Google sign-in, Gmail SMTP, or something else? PRD.md currently specifies Nodemailer over an SMTP provider that remains undecided. Do not assume Google sign-in or Gmail SMTP.

## 11. Deployment notes

- Target hosting is Vercel for frontend and API where the selected runtime allows it; Express/API deployment compatibility is **TO CONFIRM**.
- Keep preview and production environments/configuration separate.
- Use Vercel Hobby only for development/testing. Public-launch hosting and a custom domain are **TO CONFIRM**; ask before selecting a paid service/plan.
- COD and Contact to Order are included in the free first release. SSLCOMMERZ is sandbox-only for development; never use live credentials in development. Live use is conditional on approved merchant account.
- Never put test credentials into a public/production environment.
- Do not deploy or change hosting configuration without following the project ownerâ€™s approval instructions and existing repository setup.

## 12. Code style

- Use ES modules and clear names.
- Keep functions small and focused; add comments only when they clarify non-obvious decisions.
- Remove unused code and do not leave `console.log` in finished code.
- Follow existing ESLint/Prettier configuration if present. Whether either tool/config currently exists is **TO CONFIRM**; do not add packages/config without approval.
- Avoid unrelated formatting or refactors while implementing a feature.

## 13. Testing rules

For each feature, test the complete frontend and backend together after integration. Cover:

- Main happy path and important invalid, failure, empty, unavailable, and retry states.
- Server validation, persistence, authorization, and privacy where relevant.
- Responsive mobile/tablet/desktop behavior, keyboard use, focus, and accessibility states.
- OTP expiry/reuse/rate limits/enumeration protections; upload restrictions; SMTP failure; payment callbacks when applicable.
- No mock data in a completed feature path.

Test tools and commands are **TO CONFIRM** because no package manifests or test configuration were found. Inspect existing tools before choosing or adding any.

## 14. Git rules

- Prefer small, focused commits and one feature per branch where practical.
- Use clear commit messages that describe the change.
- Never commit `.env` files, secrets, real OTPs, or credentials.
- Do not delete files or rewrite project history without explicit owner approval.

## 15. Ask before doing

Ask the project owner before:

- Adding, removing, upgrading, or replacing dependencies.
- Selecting or using any paid service, package, API, or plan.
- Making a breaking database/model or API-contract change.
- Changing authentication, session behavior, roles, or authorization policy.
- Deleting files or making destructive changes.
- Changing the primary navigation order/labels or other PRD requirements.
- Choosing an unresolved provider, policy, market, payment method, storage service, or business rule.
- Doing work that is not in PRD.md or TASKS.md.

## 16. Definition of done

A feature is done only when its Frontend, Backend, and Test packages are complete and all applicable checks below pass. If a check does not apply (for example a static/read-only feature), record why rather than silently skipping it.

- [ ] Acceptance criteria and page states are understood.
- [ ] Frontend works on mobile, tablet, and desktop; keyboard and focus work.
- [ ] Backend validates input and returns clear success/error responses.
- [ ] Data is saved, and authorization is enforced where needed.
- [ ] Frontend uses the real backend; no mock data remains.
- [ ] Main flow and important failure/empty cases pass.
- [ ] No critical accessibility, privacy, security, or broken-link problem.
- [ ] Known limits are written down; the feature is marked done.

## 17. Open questions / TO CONFIRM

Resolve applicable items in TASKS.md before dependent work. This list records repository/runtime unknowns found while creating these instructions:

- Actual package versions and installed dependencies; no package.json or lockfile was present at inspection.
- Actual frontend/backend subfolder contents and whether `client/` and `server/` are the intended application roots; both directories were empty at inspection.
- Install, frontend run, API run, build, lint, test, and deploy commands/scripts.
- Whether ESLint, Prettier, or testing tools/configuration exist.
- Actual environment-variable names and whether `.env.example` exists.
- SMTP provider, sender domain, and whether â€œGmailâ€ means Google sign-in or Gmail SMTP.
- Cloudinary account/setup and confirmation of current free-plan limits; upload policy itself is specified in TASKS.md 0.1.7 and PRD.md.
- Express/Vercel runtime compatibility and Better Auth session validation across deployments.
- Online payments are deferred from the free build; do not configure a payment provider.
- Public-launch hosting because Vercel Hobby is development/testing only and is non-commercial under this project constraint.
- Custom domain selection and cost.
- Current free-plan limits and whether they remain sufficient for project usage.

