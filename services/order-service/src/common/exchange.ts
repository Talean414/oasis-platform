// Exchange flow (Step 8, owner decision D11 2026-11-20): exchange only —
// never a refund, not even for defects. A paid sale can have lines returned
// and a zero-value replacement order is created against the original.
//
// Approval reason written on the replacement order's COMPLETED step. Kept
// deliberately distinct from SALE_COMPLETED_REASON so reporting can tell an
// exchange from a payment-driven completion; the audit's exception detection
// only treats manual approvals as exceptions, so it does not pollute that
// report.
export const EXCHANGE_COMPLETED_REASON = 'Stock exchanged; replacement order complete';
