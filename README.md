# api-refund-policy-doctor

A zero-dependency CLI that audits refund policy documentation before customers, support, finance, and risk teams disagree about money.

It checks scope, eligibility windows, non-refundable cases, partial/prorated refunds, refund method/timing, credits vs cash, tax/currency/fees, request intake, required evidence, approvals, SLA/statuses, API examples, customer communication, audit trail, metrics, and ownership.

## Quick start

```bash
npx api-refund-policy-doctor docs/refund-policy.md
```

## Checks

- refund scope for subscriptions, invoices, charges, cancellations, products/services
- eligibility window, trial/cooling-off, guarantees, ineligible cases
- non-refundable setup fees, custom work, used credits, abuse, overages
- partial/prorated refunds and calculation rules
- original payment method, card/bank/ACH/wire/PayPal, processing time
- cash refund vs account credit vs credit note/memo
- VAT/GST/tax, currency, FX, processing fees, jurisdiction
- portal, support ticket, email, form, API, billing contact intake
- invoice number, payment ID, receipt, reason, account/order ID evidence
- finance approvals, thresholds, dual approval, segregation
- SLA and statuses
- API examples
- customer notifications, confirmation, denial reason, receipt
- audit logs and refund metrics
- billing/finance/support/risk/legal ownership

## CI

```bash
api-refund-policy-doctor docs/refund-policy.md --min-score 85
```

## License

MIT
