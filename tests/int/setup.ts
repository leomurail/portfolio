/**
 * Préparation des tests d'intégration (tests/int/setup.ts).
 *
 * Garde-fou : refuse de tourner ailleurs que sur une base de TEST, pour qu'un mauvais
 * DATABASE_URL ne vide jamais la base de développement.
 */
import { PrismaClient } from '@prisma/client';
import { afterAll } from 'vitest';

const database = URL.canParse(process.env.DATABASE_URL ?? '')
  ? new URL(process.env.DATABASE_URL!).pathname
  : '';
if (!/test/.test(database)) {
  throw new Error(
    `Tests d'intégration refusés : DATABASE_URL ne pointe pas vers une base de test (« ${database} »).`,
  );
}

export const testPrisma = new PrismaClient();

afterAll(async () => {
  await testPrisma.$disconnect();
});
