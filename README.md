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
  "claim": "The project has 3 independent data sources",
  "sources": [
    {
      "providerId": "source-a",
      "responseId": "resp_123",
      "receiptRef": "rcpt_abc"
    },
    {
      "providerId": "source-b",
      "responseId": "resp_456",
      "receiptRef": "0x266847d9..."
    }
  ]
}
```

## Principles
- Public refs only.
- Amount is always a string.
- No signing or fund movement in this pattern.
- SoftAgent / SoftPay remain optional adapters.

## Related
- [blockwave-modules](https://github.com/minikwave/blockwave-modules)
- [verification-core](https://github.com/minikwave/verification-core)
