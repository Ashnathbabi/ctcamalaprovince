const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const attempts = new Map();

function recentAttempts(key) {
  const now = Date.now();
  const timestamps = (attempts.get(key) || []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (timestamps.length === 0) {
    attempts.delete(key);
    return [];
  }

  attempts.set(key, timestamps);
  return timestamps;
}

export function isRateLimited(key) {
  return recentAttempts(key).length >= MAX_ATTEMPTS;
}

export function recordFailure(key) {
  const timestamps = recentAttempts(key);
  timestamps.push(Date.now());
  attempts.set(key, timestamps);
}

export function clearAttempts(key) {
  attempts.delete(key);
}
