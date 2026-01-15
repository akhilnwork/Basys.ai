export async function simulateNetworkConditions() {
  const delay = Math.floor(Math.random() * 1801) + 200;
  await new Promise((resolve) => setTimeout(resolve, delay));

  if (Math.random() < 0.15) {
    const error = new Error("Simulated network failure");
    (error as Error & { status?: number }).status = 500;
    throw error;
  }
}
