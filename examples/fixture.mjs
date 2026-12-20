// Synthetic snapshots stand in for distinct trusted lookups.
export function fixture() {
  const bundle = {claim:'Two providers report the same inventory count', sources:[]};
  const providers = new Map(), payments = new Map(), responses = new Map();
  for (const id of ['a', 'b']) {
    const providerId = 'provider_' + id, responseId = 'response_' + id, receiptRef = 'rcpt_demo_' + id;
    bundle.sources.push({providerId, responseId, receiptRef});
    const terms = {amount:'0.005', currency:'USDC', network:'eip155:8453', payer:'buyer', payee:providerId};
    providers.set(providerId, {...terms, ownerId:'owner_' + id});
    payments.set(receiptRef, {...terms, transactionId:receiptRef, verified:true, status:'settled'});
    responses.set(responseId, {providerId, receiptRef, claim:bundle.claim, valid:true});
  }
  return {bundle, providers, payments, responses};
}
