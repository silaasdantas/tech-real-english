export async function retry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  let lastError;

  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      console.log(`Retry ${i + 1}/${retries}`);
    }
  }

  throw lastError;
}
