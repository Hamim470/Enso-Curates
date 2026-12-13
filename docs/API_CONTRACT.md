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
