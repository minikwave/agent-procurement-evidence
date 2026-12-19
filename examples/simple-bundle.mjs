const evidenceBundle = {
  claim: "Multiple paid sources confirm the result",
  sources: [
    {
      providerId: "data-provider-1",
      responseId: "resp_001",
      receiptRef: "rcpt_softpay_123",
    },
    {
      providerId: "data-provider-2",
      responseId: "resp_002",
      receiptRef: "0x266847d9f6085e6756f04d791c8256c67749e89493a8da5671578caab733988d",
    },
  ],
};

function validateBundle(bundle) {
  if (!bundle.sources || bundle.sources.length < 2) {
    return { status: "FAILED", narrative: "Need at least 2 independent sources" };
  }
  const hasReceipts = bundle.sources.every((s) => s.receiptRef);
  if (!hasReceipts) {
    return { status: "FAILED", narrative: "Every source must have a receipt ref" };
  }
  return { status: "PASSED", narrative: "Evidence bundle is well-formed" };
}

console.log(validateBundle(evidenceBundle));
