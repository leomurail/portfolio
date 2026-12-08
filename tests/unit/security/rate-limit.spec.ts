import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));
vi.mock('next/headers', () => ({
  headers: vi.fn(async () => new Headers({ 'x-forwarded-for': '203.0.113.10, 10.0.0.1' })),
}));

import {
  MAX_FAILED_ATTEMPTS,
  WINDOW_MS,
  checkRateLimit,
  clearRateLimit,
  getClientIp,
  recordRateLimitFailure,
} from '@/lib/security/rate-limit';

describe('auth rate limiter', () => {
  const key = 'test-client-ip';

  beforeEach(() => {
    vi.useFakeTimers();
    clearRateLimit(key);
  });

  afterEach(() => {
    clearRateLimit(key);
    vi.useRealTimers();
  });

  it('allows requests up to MAX_FAILED_ATTEMPTS and locks afterwards', () => {
    expect(checkRateLimit(key)).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
      remainingAttempts: MAX_FAILED_ATTEMPTS,
    });

    for (let i = 1; i < MAX_FAILED_ATTEMPTS; i += 1) {
      const res = recordRateLimitFailure(key);
      expect(res.attempts).toBe(i);
      expect(res.lockedUntil).toBeNull();
    }

    const locked = recordRateLimitFailure(key);
    expect(locked.attempts).toBe(MAX_FAILED_ATTEMPTS);
    expect(locked.lockedUntil).not.toBeNull();
    expect(locked.retryAfterSeconds).toBeGreaterThan(0);

    const status = checkRateLimit(key);
    expect(status.allowed).toBe(false);
    expect(status.remainingAttempts).toBe(0);
  });

  it('resets the window after WINDOW_MS elapses', () => {
    recordRateLimitFailure(key);
    expect(checkRateLimit(key).remainingAttempts).toBe(MAX_FAILED_ATTEMPTS - 1);

    vi.advanceTimersByTime(WINDOW_MS + 1000);
    expect(checkRateLimit(key)).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
      remainingAttempts: MAX_FAILED_ATTEMPTS,
    });
  });

  it('extracts client IP from x-forwarded-for header', async () => {
    expect(await getClientIp()).toBe('203.0.113.10');
  });
});
