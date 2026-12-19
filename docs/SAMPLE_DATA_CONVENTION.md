# Development Sample-Data Convention

## Purpose and scope

This document defines how development-only fixtures and sample records must be isolated and identified so they cannot be mistaken for genuine reviews, sales, inventory, orders, or users. This task defines the convention only. Creating fixtures, implementing loaders, and verifying runtime behavior belong to the relevant feature tasks.

## File and folder isolation

- Keep fixtures and seed data in dedicated development-only locations, such as `server/src/seeds/` or `fixtures/dev/`.
- Do not place sample data in production data modules, application defaults, or default migrations.
- Keep sample data clearly separate from real records and production data paths.

## Explicit labels and metadata

- Mark every sample review, order/sale, inventory item, and user with an unmistakable `[DEMO]` or `Sample` identifier and/or an explicit `isDemo: true` or `isSample: true` flag.
- Use clearly synthetic names and reserved example addresses such as `demo-user@example.test`; never use real customer information.
- Never create a fake “verified purchase” claim.
- Do not present sample sales as real revenue or sample inventory as a real stock claim.

## UI and API guardrails

- Whenever development fixtures appear in a UI, show a visible “Sample” or “Demo” badge/banner near the data.
- API responses and logs must distinguish demo records from real records; do not let a fixture silently appear as genuine data.
- Keep fixture-only indicators out of customer-facing production responses.

## Production protection

- Every seed/fixture loader must require both a non-production environment (`NODE_ENV !== "production"`) and an explicit opt-in such as `ALLOW_DEMO_SEED=true`.
- If either guard is absent or fails, the loader must refuse to seed data. Production must never seed or serve demo data by default.
- Do not expose an endpoint or UI control that can enable demo seeding in production.

## Cleanup and reset

- Provide a development-only way in the relevant feature task to wipe or exclude sample records without affecting real data.
- Before staging or production verification, remove dev fixtures from the tested data path, clear any demo records, and confirm they are not returned by customer-facing endpoints.
- Keep staging verification free of demo fixtures unless a separate, explicitly approved staging dataset and labeling policy is documented.

## Implementation boundary

This is a convention, not an implementation. It does not create fixture files, seed scripts, schemas, or runtime guards. Those are implemented and tested in the corresponding feature tasks.
