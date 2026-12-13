# PRD.md and TASKS.md Consistency Review

## 1. Summary

**Result: Needs fixes — 3/10.** TASKS.md contains useful detailed coverage for storefront, content, reviews, complaints, returns, authentication, and administration. However, it does not match the current PRD's stale order/email scope, still has only 17 numbered feature headings (no split 5A/5B or admin orders), and several requested quality gates and requirements are absent or contradictory.

## 2. Issues

| # | File | Location | Problem | Severity (High/Medium/Low) | Suggested fix |
|---|---|---|---|---|---|
| 1 | PRD.md / TASKS.md | PRD §9 Slice 5; TASKS Phase 2 Feature 5 and Phase 0 0.2.2/0.2.19/0.2.20 | PRD/TASKS describe online checkout as deferred and COD/contact ordering as undecided. Current requested decision requires COD and Contact to Order in release 1, with SSLCOMMERZ as a separate conditional sandbox feature. | High | Update PRD scope and replace Feature 5 with 5A/5B; update Phase 0 decisions and release readiness. |
| 2 | PRD.md / TASKS.md | PRD §4.2, §5, §7, §9–12; TASKS Feature 5, Feature 16, summary | Missing Cart/Checkout/Order confirmation/Order tracking pages, order and payment requirements/entities, SSLCOMMERZ lifecycle/security, acceptance criteria, and admin order management. | High | Add requested order requirements, Order/OrderItem/PaymentAttempt/Inquiry entities, admin slice 16B, tests and first-release scope. |
| 3 | PRD.md / TASKS.md | PRD §5.5, §7, §11; TASKS 0.2.6 and Feature 8 | PRD says verified purchase requires trusted order evidence but does not state the exact qualifying condition. TASKS assumes qualifying evidence without making the condition an explicit blocked decision. | High | Add TO CONFIRM for the exact order status/condition; ensure Feature 8/15 gate the badge on that decision. |
| 4 | PRD.md / TASKS.md | PRD §§5.6, 5.7, 5.10, 7, 8, 9 Slice 9–10, 11, 12; TASKS 0.1.8, 0.2.13, 9.B.6, 9.T.3, 10.B.5, 10.T.3, 12.B.7, 17.B.3 | Email plan contradicts the latest decision: PRD/TASKS still name Brevo, a 3,000/day limit, and a real sender address. The latest decision is Gmail SMTP for development/testing, generic environment-driven configuration, and production-provider/domain selection before launch. | High | Remove real email addresses and stale Brevo claims from docs; update email tasks and add Gmail setup/test plus blocked production-provider/domain decision. |
| 5 | TASKS.md | Phase 2 Feature 5 | Feature 5 is marked deferred rather than split into required Feature 5A and conditional Feature 5B. The package does not cover checkout fields, COD persistence/status, secure tracking, contact inquiry saving, abuse protection, or gateway verification. | High | Replace with 5A and 5B; each needs F/B/T packages and the eight-check completion gate. |
| 6 | TASKS.md | Phase 6 Feature 16; summary table | Admin order management Feature 16B is absent. Only complaint/return management exists as Feature 16. | High | Add Feature 16B after staff authentication and 5A, with order queue, confirmation/cancel/delivered actions, call list, and inquiry list. |
| 7 | PRD.md | §11, Five biggest risks, Five most important questions | Open questions still refer to an undecided COD/contact path and Brevo owner/sender; the eight new order/payment questions are missing. | High | Replace stale questions and list all eight requested order/payment decisions as TO CONFIRM. |
| 8 | PRD.md / TASKS.md | PRD §12; TASKS 17.B.6, 17.T.2, summary Feature 5 | Release boundary and release tests say online payment is deferred and prohibit payment credentials, conflicting with SSLCOMMERZ sandbox development and conditional live use. | High | Include COD/contact in Release 1; make SSLCOMMERZ a separate conditional feature and explicitly forbid live credentials in development. |
| 9 | TASKS.md | Every Feature’s Test package; e.g. 1.T.5, 8.T.5, 9.T.6, 17.T.7 | Completion gates generally contain all eight checks, but there is no explicit global audit that every feature has F/B/T, Backend connects real API/removes mock data, or every feature waits for DONE. Several conditional/static backend packages do not clearly record not-applicable resolution. | Medium | Audit all features and add explicit F→B→T order and applicability/exit criteria consistently. |
| 10 | TASKS.md | Features 1–17; e.g. 1.B.1–1.B.4 | Backend packages do not consistently include a real-API integration/removal-of-sample-data task; some are conditional or only partially connect data. | Medium | Add/clarify the B integration task for each feature and state when it is not applicable. |
| 11 | TASKS.md | Phase 0 0.1.13–0.1.14; 0.2.13 | SMTP tasks contain stale Brevo selection and limits. There is no Gmail account/2-Step Verification/app-password/.env.example/gitignore/test-email task, nor a blocked production-provider/domain task. | High | Update Phase 0 per latest email decision; never record actual app-password or email values. |
| 12 | TASKS.md | Feature 9 tasks 9.B.6, 9.T.3; Feature 10 10.B.5, 10.T.3; Feature 16 16.B.4, 16.T.3 | Email failure persistence is covered in part, but tasks do not use the required exact shared environment-configured Nodemailer transport wording; Feature 9/10 test references Brevo. | Medium | Standardize shared transport wording; explicitly test SMTP failure without losing case/reference. |
| 13 | PRD.md / TASKS.md | PRD §5.7 duplicate rate-limit bullets; TASKS features with out-of-order IDs such as 9.B.10 before 9.B.3, 13.B.6 before 13.B.3 | Duplicate PRD requirement and task IDs appear out of sequence, making work order harder to follow. | Low | Remove duplicate bullet; reorder task lines without changing IDs. |
| 14 | TASKS.md | Phase 2, Phase 3, Phase 4, Phase 5, Phase 6 headings/dependencies | Feature numbering exists for 1–17, but PRD’s 17 slices are not all represented as matching task features after the requested split/additions; current 17 does not include 5A/5B/16B. Dependencies must be revisited to ensure no later-feature dependency after inserting 5B/16B. | High | Preserve existing numbers; use 5A/5B and 16B labels, then validate dependency graph and summary. |
| 15 | TASKS.md | 0.2.7, 0.2.8, 0.2.9, 0.2.10, 0.2.13, 0.2.20; summary table | Some blocked decisions are correctly tracked, but stale decisions are marked resolved and there are no blocked tasks for contact channels, delivery/currency, order statuses, COD fraud/cancel rules, merchant terms, callback testing, customer cancellation, and badge condition. | High | Mark only settled decisions complete and add one blocked Phase 0 task for each unresolved question. |
| 16 | TASKS.md | Feature 1 and 4.1 navigation tasks | Exact top navigation order and labels are present and match PRD, including “About Us.” and “Contact”. | Low | No change needed; preserve exact wording. |
| 17 | TASKS.md | Features 6, 8, 14, 15 | Expert-reviewed attribution is tied to credentials and editorial record; verified purchase is tied to order evidence; curated Best Sellers rule is covered in product tasks. Keep these rules when editing. | Low | Preserve; make verified-purchase qualifying condition explicitly TO CONFIRM. |

## 3. Missing tasks (copy-ready)

```markdown
- [!] 0.2.23 Confirm approved Contact to Order channels (phone number, WhatsApp, Messenger link). **Open question:** which contact channels and exact links/numbers may be published?
- [!] 0.2.24 Confirm delivery areas, delivery charge rules, and currency. **Open question:** where will COD delivery be available, what charges apply, and which currency is used?
- [!] 0.2.25 Confirm final order statuses and which staff roles may change them. **Open question:** what is the final minimal status list and who may transition each status?
- [!] 0.2.26 Confirm COD cancellation and fake-order handling rules. **Open question:** when may staff cancel a suspected fake order and what handling rules apply?
- [!] 0.2.27 Confirm SSLCOMMERZ merchant account status, sandbox access, fees, and settlement terms directly with SSLCOMMERZ. **Open question:** what are the confirmed account terms? Do not assume fees.
- [!] 0.2.28 Confirm how SSLCOMMERZ return/notification URLs will be publicly reachable for development testing. **Open question:** which approved no-cost method provides the public callback address?
- [!] 0.2.29 Confirm whether a customer may cancel an order and the allowed cancellation window. **Open question:** when, if ever, may a customer cancel?
- [!] 0.2.30 Confirm the exact qualifying order condition for “Verified purchase.” **Open question:** which order status or evidence qualifies?
- [ ] 0.1.21 Prepare dedicated Gmail SMTP account for development/testing and enable 2-Step Verification; do not record credentials in repository files.
- [ ] 0.1.22 Create a Google app password named “Enso Curates” and store it only in the local .env file; never print or commit it.
- [ ] 0.1.23 Add SMTP variables to .env.example using placeholders only and confirm .env/.env.local are ignored by Git.
- [ ] 0.1.24 Send one test email through the shared Nodemailer transport and confirm delivery, including checking spam.
- [!] 0.2.31 Before public launch, choose a transactional email provider and verified sender domain; confirm SPF/DKIM setup. **Open question:** which provider/domain will be used in production?
```

## 4. Tasks to remove or change

- Change TASKS 0.1.8, 0.1.13, 0.1.14, 0.2.13, 9.B.6, 9.T.3, 10.B.5, 10.T.3, and 12.B.7: remove Brevo/provider-limit assumptions and use Gmail SMTP for development/testing plus a blocked production-provider decision.
- Change TASKS 0.2.2 and 0.2.19: remove “online payments deferred” as a settled scope decision; COD/contact are in Release 1 and SSLCOMMERZ sandbox is conditional.
- Replace TASKS Feature 5 and summary row with Feature 5A (Cart, COD checkout and Contact to Order) and Feature 5B (SSLCOMMERZ online payment, conditional). Preserve existing unrelated feature numbers.
- Add Feature 16B (Admin order management) and update Feature 16/17 dependencies and summary accordingly.
- Change TASKS 17.B.6 and 17.T.2: do not prohibit all payment-provider configuration; require sandbox/live separation, merchant approval for live, and no live credentials in development.
- Update PRD §2, §4.2, §5, §7, §9, §10, §11, §12, risk list, and key questions to include the accepted order decision and remove stale claims that online checkout is wholly out of scope.
- Update PRD §§5.6, 5.7, 5.10, 7, 8, 9, 11, and risks/questions to replace Brevo and the real sender address with the latest Gmail-development/production-redecision policy. Never copy real email addresses or credentials into docs.
- Preserve the eight-check completion gate in every new feature’s Test package and make each package follow F, B, T order.
- No clearly unsupported new product feature was identified; most extra/stale work is policy contradicted by the newer decisions and should be changed, not moved to Later.

## 5. Questions to answer before development

1. Which phone number, WhatsApp number/link, and Messenger link are approved for Contact to Order?
2. Which delivery areas are served, what delivery charges apply, and what currency is used?
3. What is the final order status list, and which roles may change each status?
4. What are the COD cancellation and suspected-fake-order handling rules?
5. What is the SSLCOMMERZ merchant-account status and sandbox access? Confirm fees and settlement terms directly with SSLCOMMERZ.
6. How will public SSLCOMMERZ return and notification URLs be made available during development?
7. May customers cancel orders, and until when?
8. What exact order condition qualifies a review for the “Verified purchase” badge?
9. Who will create/own the dedicated Gmail SMTP account and app password for development/testing? Do not share the app password in chat or documentation.
10. Which transactional email provider and verified domain will be selected before public launch, and who will configure SPF/DKIM?
11. Resolve existing PRD/TASKS open decisions still relevant to launch: market/languages/currency/tax, return/refund policies, customer verification/retention, staff roles, product/content sources, review moderation/expert credentials, case handling, budget/deadline/metrics, and hosting/domain/free-plan constraints.

## 6. Final checklist — fix first

- [ ] Replace stale email-provider references and remove real sender details from documentation.
- [ ] Update PRD order scope and add order pages, data, requirements, acceptance criteria, questions, and release boundary.
- [ ] Replace Feature 5 with 5A/5B and add Feature 16B without renumbering existing features.
- [ ] Add Phase 0 blocked decisions and validate dependencies and task IDs.
- [ ] Confirm every feature has ordered F/B/T packages, real-API integration, and the eight-point completion gate.
- [ ] Recheck exact navigation and preserve review/content trust, upload, security, accessibility, and case privacy requirements.

Do you want me to apply these fixes to TASKS.md?
