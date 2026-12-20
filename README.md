# Agent Procurement Evidence

Thin open pattern for linking claims to paid provider responses and receipts.

Inspired by the Evidence Bundle concept in FairX402 (internal SoftAgent module).  
This is an independent example. It does not depend on SoftAgent or SoftPay core.

## What it shows
- A claim can reference one or more provider responses.
- Each provider response can reference a payment receipt (public ref).
- Payment success and response validity are separate.

## Example structure
```json
{
  "claim": "Two providers report the same inventory count",
  "sources": [
    {
      "providerId": "source-a",
      "responseId": "resp_123",
      "receiptRef": "rcpt_abc"
    },
    {
      "providerId": "source-b",
      "responseId": "resp_456",
      "receiptRef": "rcpt_demo_b"
    }
  ]
}
```

## Run the synthetic example

Use Node 22 with `node examples/simple-bundle.mjs` and `node --test validate.test.mjs`. No packages, accounts or network requests are needed.

`validateBundle(bundle, {providers, responses, payments})` accepts three independent maps from trusted lookups. The provider registry defines beneficial ownership, expected payer, payee, asset, network and exact decimal price. Verify responses against the claim and payment records against the registry. A missing response after payment puts the case on hold. Check status on the same receipt before any further action.

The synthetic maps demonstrate the interface. In production an operator must obtain these mappings independently. A claimant cannot establish ownership, successful payment or response validity by supplying its own maps.

## Principles
- Public refs only.
- Amount is always a string.
- No signing or fund movement in this pattern.
- SoftAgent / SoftPay remain optional adapters.

## Related
- [blockwave-modules](https://github.com/minikwave/blockwave-modules)
- [verification-core](https://github.com/minikwave/verification-core)
