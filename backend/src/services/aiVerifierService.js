export const verifyBillImage = async (billImageUrl) => {
  if (!process.env.AI_BILL_VERIFIER_URL) {
    return {
      verdict: 'unknown',
      confidence: 0,
      message: 'AI verifier URL not configured',
    };
  }

  const response = await fetch(process.env.AI_BILL_VERIFIER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageUrl: billImageUrl }),
  });

  if (!response.ok) {
    throw new Error('Bill verification failed');
  }

  return response.json();
};
