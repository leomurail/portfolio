import { describe, expect, it } from 'vitest';

import { testPrisma } from './setup';

describe('database integration', () => {
  it('connects to the MySQL test database and queries schema tables', async () => {
    const result = await testPrisma.$queryRaw<Array<{ ok: bigint | number }>>`SELECT 1 AS ok`;
    expect(Number(result[0]?.ok)).toBe(1);

    const categoriesCount = await testPrisma.categories.count();
    expect(categoriesCount).toBeGreaterThanOrEqual(0);
  });
});
