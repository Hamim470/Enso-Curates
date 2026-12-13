# Enso Curates Decisions and Open Questions

Format: ID | Question | Why it matters | Options | Status | Related tasks

## Technical and deployment decisions

| ID | Question | Why it matters | Options | Status | Related tasks |
|---|---|---|---|---|---|
| D-001 | Confirm Node 22.x in the Vercel dashboard dropdown, or move local Node and server engines to 24.x (Vercel docs conflict). | The supplied Vercel docs disagree about whether Node 22.x is selectable; production must use a runtime actually available to the project. | Confirm 22.x in dashboard; or change local/server engines to 24.x after owner approval. | Open | 0.1.2a, 0.1.3 |
| D-002 | Vercel Express deployment limits: 250 MB function bundle; `express.static()` is ignored; serve static files from `public/`. | API deployment and static asset handling must fit the platform limits. | Keep bundle within limit and serve static assets from `public/`; choose another approved hosting approach if requirements exceed limits. | Decided | 0.1.2, 0.1.3 |
| D-003 | Better Auth with Express and MongoDB: use a single MongoDB driver and design session setup in 0.1.3. | Avoid duplicate MongoDB drivers and define secure session validation across the frontend/API boundary. | Reuse the Mongoose connection/client with the Better Auth Mongo adapter; define cookie domain, CORS, and origin/CSRF settings if deployed separately. | Open | 0.1.2, 0.1.3, 0.1.9 |
| D-004 | Pin `mongodb` exactly to 7.9.1 to match Mongoose `~7.9` and prevent a second driver copy. Re-run `npm ls mongodb` after upgrades to Mongoose, Better Auth, or MongoDB, and keep one version. | A single resolved driver avoids version duplication and maintains Mongoose and Better Auth adapter compatibility. | Keep exact `mongodb@7.9.1`; review and re-verify together on dependency upgrades. | Decided | 0.1.2 |

## Product-owner decisions

| ID | Question | Why it matters | Options | Status | Related tasks |
|---|---|---|---|---|---|
| D-005 | Confirm launch markets, languages, currencies, tax, and shipping rules. | These choices affect catalog, checkout, customer content, and legal requirements. | Owner to specify launch markets and rules. | Open | 0.2.1 |
| D-006 | Confirm return/exchange/refund eligibility, conditions, exclusions, and time limits. | Customer-facing policy and server eligibility must agree. | Owner supplies policy; no values assumed. | Open | 0.2.3 |
| D-007 | Choose customer identity verification for case tracking and review submission. | Private case data and review submission need appropriate access controls. | Account sign-in, email OTP, or another approved method. | Open | 0.2.4, 0.2.15, 0.2.16 |
| D-008 | Define staff roles and permissions. | Every protected admin action needs server-side authorization. | Owner specifies roles and allowed actions. | Open | 0.2.5 |
| D-009 | Identify trusted order/sales data and the exact purchase-verification condition. | Best Sellers and verified-purchase labels require evidence from order data. | Owner identifies data source and qualifying condition. | Open | 0.2.6 |
| D-010 | Approve About Us/brand content. | Public brand claims must be accurate and approved. | Owner supplies approved copy and facts. | Open | 0.2.7 |
| D-011 | Identify trusted product data and imagery sources. | Product descriptions and images must be accurate and authorized. | Owner supplies approved sources. | Open | 0.2.8 |
| D-012 | Define review moderation, expert-review credentials, and editorial approval rules. | Reviews and expert-reviewed claims must be genuine and evidence-backed. | Owner defines moderation and credential evidence. | Open | 0.2.9 |
| D-013 | Define complaint/return statuses, response targets, escalation, notifications, and retention periods. | Support workflows and customer expectations depend on these policies. | Owner specifies statuses and operating rules. | Open | 0.2.10, 0.2.21, 0.2.22 |
| D-014 | Confirm budget, deadline, team capacity, and measurable success targets. | Scope and release planning depend on available resources and goals. | Owner supplies values. | Open | 0.2.11, 0.2.17 |
| D-015 | Confirm privacy, consumer, accessibility, and retention obligations for launch markets. | Product behavior and data handling must meet applicable obligations. | Owner confirms applicable requirements with qualified sources. | Open | 0.2.12, 0.2.21 |
| D-016 | Confirm whether SMS is required and, only if approved, select a provider. | SMS changes verification, notification, cost, and operational scope. | No SMS; or owner approves a provider and use cases. | Open | 0.2.14 |
| D-017 | Confirm how customers provide/retrieve email for OTP and notifications when email is optional or absent. | OTP and status notification flows need a reachable customer destination. | Owner chooses an approved collection/retrieval method. | Open | 0.2.15 |
| D-018 | Confirm acceptable frontend/API hosting architecture and session boundary. | Deployment choices affect auth, cookies, CORS, and runtime compatibility. | Owner approves architecture after runtime/session review. | Open | 0.2.18, 0.1.3 |
| D-019 | Confirm order path and COD/contact-to-order rules. | Checkout needs approved behavior and must not invent delivery or cancellation policy. | COD, contact-to-order, or both, with exact rules supplied by owner. | Open | 0.2.20 |
| D-020 | Define retention/deletion periods for cases, OTPs, accounts, and attachments. | Personal data must not be kept indefinitely without an approved policy. | Owner specifies periods and deletion triggers. | Open | 0.2.21 |
| D-021 | Confirm support categories, assignment, response targets, escalation, and notifications. | Staff queues and customer communications depend on approved service rules. | Owner specifies the support operating model. | Open | 0.2.22 |
| D-022 | Confirm approved Contact to Order channels and links/numbers. | Only approved contact destinations may be published to customers. | Owner supplies approved phone, WhatsApp, or Messenger details. | Open | 0.2.23 |
| D-023 | Confirm delivery areas, delivery charges, and currency for orders. | COD checkout totals and availability depend on approved logistics rules. | Owner supplies areas, charge rules, and currency. | Open | 0.2.24 |
| D-024 | Confirm final order statuses and which staff roles may change them. | Order lifecycle and authorization need precise transitions. | Owner supplies status list and role permissions. | Open | 0.2.25 |
| D-025 | Confirm COD cancellation and suspected-fake-order handling rules. | Staff need authorized, consistent abuse handling. | Owner supplies cancel/fraud policy. | Open | 0.2.26 |
| D-026 | Confirm SSLCOMMERZ merchant account status, sandbox access, fees, and settlement terms directly with SSLCOMMERZ. | Payment development and live activation depend on verified merchant terms. | Owner confirms directly with SSLCOMMERZ; do not assume fees. | Open | 0.2.27 |
| D-027 | Confirm how public SSLCOMMERZ return/notification URLs will be available during development. | Gateway callbacks require reachable public endpoints. | Owner selects an approved no-cost development approach. | Open | 0.2.28 |
| D-028 | Confirm whether customers may cancel orders and the allowed time window. | Customer order controls must follow an approved policy. | Owner supplies cancellation rule. | Open | 0.2.29 |

