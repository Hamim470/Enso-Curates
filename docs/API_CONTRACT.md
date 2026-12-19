# Enso Curates API Contract

**Source of truth:** this document defines the response contract for Enso Curates routes. Routes under `/api/auth/*` are handled by Better Auth and use its own response format; this contract covers our own routes.

## Success response

Always return this envelope, including when there is no data; do not use `204` empty bodies.

```json
{
  "success": true,
  "data": {},
  "meta": {
    "pagination": { "page": 1, "pageSize": 20, "total": 42, "totalPages": 3 }
  }
}
```

`data` is an object, array, or `null`. `meta` is optional; pagination metadata has `page`, `pageSize`, `total`, and `totalPages`.

## Error response

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "The requested resource was not found.",
    "details": null,
    "requestId": "req_example_123"
  }
}
```

`details` is optional. `error.code` is stable and machine-readable. `message` is plain text and safe to show to a user.

## Validation errors

Use HTTP 422 and code `VALIDATION_ERROR`. Include `error.fields`:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields.",
    "fields": [
      { "field": "email", "code": "INVALID_FORMAT", "message": "Enter a valid email address." }
    ],
    "requestId": "req_example_124"
  }
}
```

Field error codes: `REQUIRED`, `INVALID_FORMAT`, `TOO_SHORT`, `TOO_LONG`, `OUT_OF_RANGE`, `NOT_ALLOWED`, `FILE_TOO_LARGE`, `FILE_TYPE_NOT_ALLOWED`.

## HTTP status and error codes

| HTTP status | Code | Meaning |
|---:|---|---|
| 200 | — | Successful request |
| 201 | — | Resource created |
| 400 | `BAD_REQUEST` | Malformed or invalid request |
| 401 | `UNAUTHENTICATED` | Authentication required or invalid |
| 403 | `FORBIDDEN` | Authenticated caller lacks permission |
| 404 | `NOT_FOUND` | Resource not found |
| 409 | `CONFLICT` | Request conflicts with current state |
| 422 | `VALIDATION_ERROR` | Field validation failed |
| 429 | `RATE_LIMITED` | Request limit exceeded |
| 500 | `INTERNAL_ERROR` | Unexpected server error |
| 503 | `SERVICE_UNAVAILABLE` | Required service temporarily unavailable |

## Security rules

- Never include stack traces, secrets, OTP values, internal notes, or raw database errors in responses.
- OTP and case-lookup errors use generic messages that do not reveal whether an email, order, or case exists (PRD §§5.6, 5.7, 8).
- Keep error codes stable even when user-facing wording changes.

## Customer identity verification contract

### Complaint and return case tracking

- A Better Auth session may access a complaint or return case only when the authenticated account matches the case owner.
- Guest-order case access may use a 6-digit email OTP sent through Brevo/Nodemailer to the email address stored on the case. OTP challenges must be short-lived, single-use, attempt/resend rate-limited, and stored only as a secure verifier.
- OTP and case-lookup failures must use generic responses that do not reveal whether an account, email, order, or case exists.
- A case reference, without a matched Better Auth session or successful OTP challenge, must never return case details, status history, customer details, messages, or private attachments.

### Review submission

- Review submission is authenticated-only. The API must require a valid Better Auth session.
- The server must match the authenticated customer to an order whose status is delivered and whose order items contain the reviewed product.
- Anonymous and guest review submissions are invalid. Client-supplied verified-purchase flags are not accepted.
- The server derives the verified-purchase state and moderation state; approved public reviews may carry the verified-purchase label only from matching non-demo MongoDB order evidence in `Paid` or `Delivered` status, excluding cancelled/refunded orders.

## Best Sellers and verified-purchase data contract

- The internal MongoDB `orders` collection is the authoritative order/sales source. Every sales and purchase check must exclude records with `isDemo === true` and all 0.1.10 sample/demo fixtures.
- COD delivery evidence must be verified as delivered. SSLCommerz evidence must come from server-validated IPN transactions.
- Best Sellers ranking uses net item quantities from non-demo orders in `Paid` or `Delivered` status. Cancelled, returned, and refunded orders are excluded. Manual rankings and demo/sample quantities are prohibited.
- If no qualifying real sales exist, the collection must use a curated label and must not display a measured-sales or Best Sellers sales-backed claim.
- Verified Purchase requires an authenticated customer's `userId` plus matching `productId` in a non-demo order with `Paid` or `Delivered` status. Cancelled and refunded orders do not qualify.

## Authorization contract

- Release 1 roles are `customer` and `admin`. Roles must originate from the validated Better Auth session or server-side database.
- Protected routes must return `401 UNAUTHENTICATED` for missing/invalid sessions and `403 FORBIDDEN` when an authenticated caller lacks the required role or ownership.
- `requireRole('admin')` is required for products, editorial content, review moderation/expert credentials, complaint/return case administration and private attachments, final refund/exchange approvals, and role changes.
- `customer` access requires authentication plus ownership checks for own orders/cases/attachments. Approved guest case access uses the separate Email OTP verification contract.
- A future `support_agent` role may have only case investigation, assignment, status, and priority permissions. Final refund/exchange approval and role changes remain `admin`-only.

## Product source and image contract

- Product descriptions, pricing, and availability must originate from verified supplier/manufacturer catalogs or explicitly approved `admin` updates. No unreviewed or auto-published third-party data may enter the public catalog.
- Product publication and updates require an authenticated `admin` who verifies source authorization and record accuracy.
- Product imagery must use owner original photography or authorized supplier/manufacturer assets. Unverified or unlicensed web-scraped images must be rejected.
- Product images use server-signed Cloudinary uploads and accept JPG, PNG, or WebP only. Each image is maximum 5 MB and 25 megapixels, with maximum 6 images per product.
- Reject PDF, SVG, GIF, video, and all other product-image types. MongoDB stores only approved image URL/public ID metadata, not file contents.

## Review moderation and editorial approval contract

- All customer reviews from qualifying verified delivered-order customers start in `pending` moderation and remain absent from public responses until `admin` approval.
- Approve/reject endpoints require `admin` authorization. Every approved/rejected transition records acting `admin` ID and timestamp. Rejection requires a non-empty rejection reason.
- Public review APIs must expose only `approved` reviews and must not expose pending/rejected records or unapproved moderation notes.
- Only `admin` may grant or revoke `"Expert-reviewed"`. The designation requires stored reviewer name, qualification/role, verification source/evidence, approval timestamp, and approving `admin` ID.
- Editorial content is not public until explicit `admin` approval. Medical, health, or parenting claims require authoritative source citations and explicit `admin` fact-check sign-off.

## Request IDs and logging

- Every request has a `requestId`: accept a valid `X-Request-Id` or generate one.
- Return the ID in the `X-Request-Id` response header and in `error.requestId`.
- Use structured JSON logs. Log method, path, status, and duration.
- Never log passwords, OTPs, tokens, cookies, SMTP credentials, or full email/phone values.
- Logging-library selection is a later decision.

## Frontend behavior

- Use one shared fetch helper that reads and validates this envelope.
- For `VALIDATION_ERROR`, show each `error.fields` message beside its input.
- For other errors, show `error.message` in a general alert.
- Show `requestId` for support only on server errors.

## COD and order-confirmation contract

- COD orders may be created at $0 COD cost. Separate delivery charges and cancellation rules remain pending owner decisions and must not be invented.
- The frontend may use `wa.me` and `m.me` click-to-confirm deep links with a pre-filled order summary. These links are public contact links only; no Meta Business API or per-message fee is involved.
- WhatsApp and Messenger destinations come only from `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_MESSENGER_USERNAME`. Neither variable may contain a credential or secret.
- Order creation responses must return the order reference and customer-safe confirmation state. Do not expose internal payment/provider data.

## SSLCommerz init and validation contract

- Development and testing use SSLCommerz Sandbox Session API v4:
  `https://sandbox.sslcommerz.com/gwprocess/v4/api.php`
- Server-side validation uses the Sandbox/Live Validation API:
  `https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php`
  or the corresponding provider live validation endpoint selected by server configuration.
- Session initialization and all credential handling are server-side only. The browser must receive only a safe gateway URL/action or an equivalent customer redirect contract.
- `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASSWD`, and `SSLCOMMERZ_IS_LIVE` are server-only settings. `SSLCOMMERZ_IS_LIVE=false` is the default for development.
- Live use requires a live merchant account and owner-approved launch readiness. Live credentials must not be used in development or preview environments.
- Return callbacks and IPN notifications must be validated server-side through the provider Validation API. The server must verify transaction status, paid amount, and `BDT` currency before changing an order to paid.
- Reject mismatched amount, non-`BDT` currency, failed/cancelled/invalid status, and validation failures. Never mark paid based only on a success redirect or client-supplied provider fields.

## Examples

### Paginated list (HTTP 200)

```json
{
  "success": true,
  "data": [{ "id": "item_example_1" }],
  "meta": { "pagination": { "page": 1, "pageSize": 20, "total": 1, "totalPages": 1 } }
}
```

### Not found (HTTP 404)

```json
{
  "success": false,
  "error": { "code": "NOT_FOUND", "message": "The requested resource was not found.", "requestId": "req_example_125" }
}
```

### Validation failure (HTTP 422)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields.",
    "fields": [{ "field": "name", "code": "REQUIRED", "message": "Enter your name." }],
    "requestId": "req_example_126"
  }
}
```

## Where contracts live

This file is the source of truth. Matching JSDoc typedefs will live in `server/src/contracts/` and `client/src/lib/`. Do not create a shared package; the frontend and API are separate Vercel projects with separate root directories.

## Returns, exchanges, and refunds contract

- Return requests must be submitted within 7 calendar days from the order `deliveredAt` timestamp. Server-side validation must use the authoritative delivered timestamp, not a client-provided date.
- Accept eligibility only for unopened/unused items with original packaging/tags intact, or defective/damaged-on-arrival/wrong-item deliveries. Opened-but-unused items require complete undamaged packaging, tags, and accessories.
- Reject hygiene/personal-use items, clearance/final-sale items, and customer-used/damaged items. The arrival-defect and wrong-item exception must not be inferred by the client.
- Return photos: maximum 4, each maximum 5 MB, JPG/PNG/WebP only, maximum 25 megapixels per image, private/authenticated delivery, server-signed upload, and 15 MB aggregate submission limit.
- Exchange requires available replacement stock. When replacement stock is unavailable, offer a refund.
- Refunds execute only after staff/admin inspection and approval. Target completion is 5–7 business days after approval. Refund to the original SSLCommerz payment method where applicable; for COD orders, use the customer-provided bank/MFS transfer method only after approved verification.
- A customer may submit or track an eligible request only through the approved verification method. Request submission does not imply automatic approval or refund.
