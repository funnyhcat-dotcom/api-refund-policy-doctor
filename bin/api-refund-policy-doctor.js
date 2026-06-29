#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditRefundPolicyDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-refund-policy-doctor

Audit refund policy docs for scope, eligibility windows, non-refundable cases, partial/prorated refunds, refund method/timing, credits vs cash, tax/currency/fees, intake, evidence, approvals, SLA/statuses, API examples, communication, audit, metrics, and ownership.

Usage:\n  api-refund-policy-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditRefundPolicyDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-refund-policy-doctor: ${e.message}`);process.exit(2)}
