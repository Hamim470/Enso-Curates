# Enso Curates Session Security

## Trust boundary and authorization

The Express API is the trust boundary. It must validate the Better Auth session on every protected request with `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })`. Hiding controls in the frontend is only a usability aid, not authorization.

Deny access by default. Every route requires a valid session unless explicitly listed as public. Use `requireAuth` and `requireRole(...roles)` middleware. Return 401 (`UNAUTHENTICATED`) for missing or invalid sessions and 403 (`FORBIDDEN`) for insufficient permissions, using the envelope in [API_CONTRACT.md](./API_CONTRACT.md).

Roles must come only from server-side data: the validated Better Auth session or database. Never trust roles from a request body, query, header, or localStorage.

## Approved role and permission model

Release 1 uses two roles: `customer` as the default role and `admin` as the single owner/admin staff role. Implement the role model with the Better Auth `admin` plugin and a server-side role field. The role model is not inferred from UI controls or client input.

### `admin`

`requireRole('admin')` grants full management of:

- Products and editorial content.
- Review moderation and expert-review credentials.
- Complaint and return case queues, assignment, priority, status updates, and private attachments.
- Final refund/exchange approval.
- User and staff role changes.

### `customer`

Authenticated customers use `requireAuth` plus ownership/resource checks for their own orders, complaint/return cases, and private attachments. Guest complaint/return tracking may use the verified Email OTP path approved in 0.2.4. Customers may submit reviews only for their own delivered orders.

### Future support role

If `support_agent` is added later, it may investigate, assign, and update case status/priority. It must not receive final refund/exchange approval or role-change authority; those actions remain exclusive to `admin`.

Role changes and disabled-user behavior must be enforced in Feature 12 tests. Record whether access changes immediately or after re-login, and apply the behavior consistently in middleware/session validation.

## Cookies, CORS, and CSRF

- Session cookies must be `httpOnly`, `secure` in production, and `SameSite=Lax`. Configure Better Auth `advanced.crossSubDomainCookies` using the approved shared parent domain from `COOKIE_DOMAIN`; set `advanced.useSecureCookies` according to environment and explicitly configure `advanced.defaultCookieAttributes` to the approved cookie attributes.
- Never put session tokens in localStorage or URLs.
- CORS must allow only exact origin(s) configured in `CLIENT_ORIGIN`, with `credentials: true`. Do not use `*` or reflect arbitrary `Origin` values. Handle preflight requests.
- Set Better Auth `trustedOrigins` to the frontend origin only. Custom state-changing routes must also check `Origin` against the same allowlist. GET requests must not change state; custom JSON APIs must accept JSON only.
- Mount the Better Auth Express 5 handler using the `/api/auth/*splat` route pattern. The installed `better-auth/node` integration provides `toNodeHandler` and `fromNodeHeaders`.

## Session lifecycle and abuse controls

Configure Better Auth `session.expiresIn` and `session.updateAge`, and verify expiry and refresh behavior. Sign-out must invalidate the session on the server. Verify behavior after a role changes or a user is disabled in Feature 12.

Rate-limit sign-in, session-sensitive, OTP, and case-lookup endpoints. Keep `BETTER_AUTH_SECRET` at least 32 characters, configure Better Auth's `secret` from the server environment, and use different values for local, preview, and production. Never log or expose this secret.

## Approved customer verification rules

- Complaint and return case access requires either a Better Auth session whose account matches the case owner or a successful 6-digit Brevo email OTP challenge for the guest case's stored email address.
- OTP values are short-lived, single-use, securely stored as verifiers, and protected by attempt and resend limits. OTP responses and case lookup responses must not disclose whether an email, account, order, or case exists.
- Case references are identifiers only and never authorize access to case details or private attachments.
- Review submission requires a valid Better Auth session plus a server-matched delivered order containing the reviewed product. Anonymous or guest submissions are not allowed.
- Verified-purchase status for reviews is derived by the server from trusted order evidence; the browser or request body cannot establish or override it.

## Installed adapter and role plugin notes

The installed `better-auth/plugins/admin` export provides the approved role/admin plugin for the `customer`/`admin` model. The installed `@better-auth/mongo-adapter` signature is `mongodbAdapter(db: Db, config?: MongoDBAdapterConfig)`; its optional config accepts `client?: MongoClient`. How these will reuse Mongoose's underlying `Db` and `MongoClient` remains an implementation design decision.

## Deployment and logging

Safari blocks third-party cookies, so use the shared parent domain or the documented same-origin proxy fallback; do not rely on separate `*.vercel.app` origins for login. Vercel preview URLs are not in the production origin allowlist, so login on previews is unsupported unless the proxy fallback is used.

Never log cookies, session tokens, or `Authorization` headers.

## Acceptance tests for Feature 12

| Scenario | Expected result |
|---|---|
| Anonymous call to a protected route | 401 |
| Customer session on an admin route | 403 |
| Tampered or forged session cookie | 401 |
| Expired session | 401 |
| Request with credentials from a non-allowed origin | Blocked by CORS; no `Access-Control-Allow-Origin` for that origin |
| State-changing request with a wrong Origin header | 403 |
| Sign out, then reuse the old cookie | 401 |
| Admin changes a user's role | Access changes; record whether immediately or after re-login |
| Direct API call (curl) without the UI | Denied the same way |
| Browser DevTools: cookie shows HttpOnly, Secure, SameSite, correct Domain | Matches the approved design |
| Safari test on the production domain | Login persists |
