import { vi, describe, expect, it } from 'vitest';

vi.mock('server-only', () => ({}));

import {
  dummyPasswordVerify,
  hashPassword,
  verifyPassword,
} from '@/lib/security/password';

describe('password hashing and verification', () => {
  it('hashes a password in scrypt format and verifies it', async () => {
    const hash = await hashPassword('S3cur3!Passw0rd');

    expect(hash.startsWith('scrypt$')).toBe(true);
    expect(await verifyPassword('S3cur3!Passw0rd', hash)).toBe(true);
    expect(await verifyPassword('WrongPassword', hash)).toBe(false);
  });

  it('rejects malformed stored hashes', async () => {
    expect(await verifyPassword('anything', 'invalid')).toBe(false);
    expect(await verifyPassword('anything', 'bcrypt$10$abc$def$123$456')).toBe(false);
    expect(await verifyPassword('anything', 'scrypt$0$8$1$salt$ab')).toBe(false);
    expect(await verifyPassword('anything', 'scrypt$16384$8$1$salt$abc')).toBe(false);
  });

  it('executes dummyPasswordVerify without throwing', async () => {
    await expect(dummyPasswordVerify('test')).resolves.toBeUndefined();
    await expect(dummyPasswordVerify('')).resolves.toBeUndefined();
  });
});
