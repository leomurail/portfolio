import path from 'node:path';
import { defineConfig } from 'vitest/config';

/**
 * Tests unitaires et d'intégration (Vitest ≥ 3.2, projets).
 *
 *   unit         tests/unit/**   rapides, sans base ni réseau ni conteneur
 *   integration  tests/int/**    vraie base MySQL (DATABASE_URL de test), garde-fou actif
 *
 * La couverture se mesure sur l'ensemble (unit + integration) et la CI échoue sous les seuils.
 * E2E : Playwright, à part (playwright.config.ts).
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.spec.{ts,tsx}'],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'integration',
          include: ['tests/int/**/*.spec.{ts,tsx}'],
          environment: 'node',
          // Une seule base : les fichiers s'exécutent l'un après l'autre
          fileParallelism: false,
          setupFiles: ['tests/int/setup.ts'],
          testTimeout: 30_000,
        },
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['src/lib/security/**/*.ts'],
      exclude: ['src/**/*.d.ts'],
      reporter: ['text-summary', 'lcov', 'json-summary'],
      // Cliquet daté (2026-12-07) : projet existant sous 80 % (session.ts et schémas restants
      // de validation.ts à couvrir). À relever à chaque PR jusqu'à atteindre 80 %.
      thresholds: {
        lines: 50,
        branches: 48,
        functions: 44,
        statements: 49,
      },
    },
  },
});
