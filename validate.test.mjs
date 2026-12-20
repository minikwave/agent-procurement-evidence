import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateBundle } from './validate.mjs';
import { fixture } from './examples/fixture.mjs';

for (const [name, mutate, expected] of [
  ['independent snapshots', () => {}, 'PASSED'],
  ['one source', d => d.bundle.sources.pop(), 'FAILED'],
  ['unresolved provider', d => d.providers.clear(), 'NEEDS_ATTENTION'],
  ['shared owner', d => d.providers.get('provider_b').ownerId='owner_a', 'FAILED'],
  ['reused receipt', d => d.bundle.sources[1].receiptRef='rcpt_demo_a', 'FAILED'],
  ['reused response', d => d.bundle.sources[1].responseId='response_a', 'FAILED'],
  ['wrong claim', d => d.bundle.claim='changed', 'FAILED'],
  ['response lost after payment', d => d.responses.clear(), 'NEEDS_ATTENTION'],
  ['missing settlement', d => d.payments.clear(), 'NEEDS_ATTENTION'],
  ['pending', d => d.payments.get('rcpt_demo_b').status='pending', 'NEEDS_ATTENTION'],
  ...Object.entries({amount:0.005, currency:'ETH', network:'other', payer:'other', payee:'other',
    verified:false, transactionId:'other', status:'failed'}).map(([key,value]) =>
    [key, d => d.payments.get('rcpt_demo_b')[key] = value, 'FAILED']),
]) test(name, () => {
  const d = fixture();
  mutate(d);
  assert.equal(validateBundle(d.bundle,d).status, expected);
});
