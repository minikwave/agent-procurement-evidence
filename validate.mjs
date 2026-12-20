// Validate trusted snapshots supplied independently of a claimant's bundle.
const result = (status, narrative) => ({status, narrative});
const fail = message => result('FAILED', message);
const hold = message => result('NEEDS_ATTENTION', message);
const text = value => typeof value === 'string' && /^\S+$/.test(value);
const amount = /^(?:[1-9]\d*(?:\.\d+)?|0\.\d*[1-9]\d*)$/;

export function validateBundle(bundle, { providers, responses, payments } = {}) {
  if (!bundle || typeof bundle.claim !== 'string' || !bundle.claim.trim()
    || !Array.isArray(bundle.sources) || bundle.sources.length < 2) return fail('Need a claim and two sources');
  const groups = new Set(), responseIds = new Set(), receiptRefs = new Set();
  let incomplete = false;
  for (const item of bundle.sources) {
    if (!item || ![item.providerId, item.responseId, item.receiptRef].every(text)) return fail('Missing public reference');
    const {providerId, responseId, receiptRef} = item;
    if (responseIds.has(responseId) || receiptRefs.has(receiptRef)) return fail('Reused response or receipt');
    responseIds.add(responseId);
    receiptRefs.add(receiptRef);
    const provider = providers?.get(providerId);
    if (!provider || !text(provider.ownerId)) return hold('Resolve beneficial ownership externally');
    if (groups.has(provider.ownerId)) return fail('Providers have the same owner');
    groups.add(provider.ownerId);

    const response = responses?.get(responseId);
    if (!response) incomplete = true;
    else if (response.providerId !== providerId || response.receiptRef !== receiptRef
      || response.claim !== bundle.claim || response.valid !== true) return fail('Unverified provider response');

    const payment = payments?.get(receiptRef);
    if (!payment || payment.status === 'pending') {
      incomplete = true;
      continue;
    }
    if (payment.status !== 'settled' || payment.verified !== true) return fail('Payment not independently verified');
    if ((payment.transactionId ?? payment.settlementId) !== receiptRef
        || (payment.transactionId != null && payment.settlementId != null)) return fail('Incorrect payment reference');
    if (payment.currency != null && payment.asset != null) return fail('Ambiguous asset');
    if (typeof provider.amount !== 'string' || !amount.test(provider.amount)
        || payment.amount !== provider.amount || !text(provider.currency)
        || (payment.currency ?? payment.asset) !== provider.currency) return fail('Incorrect payment amount or asset');
    for (const field of ['payer', 'payee', 'network']) {
      if (!text(provider[field]) || payment[field] !== provider[field]) return fail('Incorrect ' + field);
    }
  }
  return incomplete ? hold('Await provider response or payment evidence. Check status without paying again.')
    : result('PASSED', 'Independent ownership, response links and trusted payment records agree');
}
