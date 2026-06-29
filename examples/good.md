# Refund Policy

## Scope and Eligibility
This refund policy covers subscription charges, invoice payments, one-time charges, plan changes, product/service fees, customer cancellations, credit notes, and payment reversals. Customers are eligible within 30 days of purchase or during a 14-day cooling-off/trial guarantee. Not eligible cases include abuse, policy violation, used credits, custom work, setup fee, overage charges, and excluded non-refundable services.

## Partial, Prorated, Method, Timing
Partial/prorated refunds are calculated from unused time, remaining period, mid-cycle adjustment, and invoice line-item calculation. Refunds are returned to the original payment method: card, bank, ACH, wire, or PayPal. Processing time is 5-10 business days after settlement. Fees, payment fee, processing fee, and jurisdiction rules may affect final amount.

## Credits, Tax, Currency
Cash refund, account credit, credit note, credit memo, store credit, future invoice applied credit, and account balance are separate outcomes. VAT/GST/tax, currency, FX exchange rate, jurisdiction, and billing address rules are documented.

## Request Intake and Evidence
Refund request intake is available through portal, support ticket, email, form, API, billing contact, self-serve flow, and customer support. Required evidence includes invoice number, payment id, receipt, refund reason, order id, account id, screenshot, contract, and usage report.

## Approvals, SLA, API
Finance approval is required above $500, manager approver above $5,000, and dual approval with segregation above $25,000. SLA: first response within 2 business days and resolution within 10 business days. Status values: submitted, pending, approved, rejected, processed, and closed.

```json
{
  "paymentId": "pay_123",
  "invoiceId": "inv_456",
  "amount": 120.50,
  "reason": "duplicate_charge",
  "outcome": "credit_note",
  "status": "pending"
}
```

## Communication, Audit, Metrics, Owners
Customers receive notification email, confirmation, receipt, denial reason, decision, and next update. Audit logs store actor, timestamp, change record, approval, and refund id. Dashboards track refund rate, aging, chargeback rate, fraud review, denied refunds, and metrics.

Owner: Billing Operations with Finance, Support, Risk, and Legal review quarterly.
