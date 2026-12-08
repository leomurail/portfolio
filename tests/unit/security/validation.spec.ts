import { describe, expect, it } from 'vitest';

import {
  AdminLoginSchema,
  AdminPasswordSetupSchema,
  AdminSetupSchema,
  AdminUsernameSchema,
  ContactSettingsSchema,
  PositiveIntIdSchema,
  ProjectSchema,
  isSafeExternalOrRelativeUrl,
  isSafeThumbnailPath,
  sanitizeThumbnailPath,
  sanitizeUrl,
} from '@/lib/security/validation';

describe('security validation helpers', () => {
  it('accepts safe relative and http(s) URLs and rejects dangerous protocols', () => {
    expect(isSafeExternalOrRelativeUrl('/projects/demo')).toBe(true);
    expect(isSafeExternalOrRelativeUrl('https://example.com/path')).toBe(true);
    expect(isSafeExternalOrRelativeUrl('http://localhost:3000')).toBe(true);

    expect(isSafeExternalOrRelativeUrl('//evil.example')).toBe(false);
    expect(isSafeExternalOrRelativeUrl('/../etc/passwd')).toBe(false);
    expect(isSafeExternalOrRelativeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalOrRelativeUrl('data:text/html,<script>')).toBe(false);
    expect(isSafeExternalOrRelativeUrl('')).toBe(false);
  });

  it('sanitizes URLs and thumbnail paths with safe fallbacks', () => {
    expect(sanitizeUrl('https://example.com')).toBe('https://example.com');
    expect(sanitizeUrl('javascript:alert(1)')).toBe('#');
    expect(sanitizeUrl(null, '/fallback')).toBe('/fallback');

    expect(isSafeThumbnailPath('/img/demo.webp')).toBe(true);
    expect(isSafeThumbnailPath('https://cdn.example.com/a.webp')).toBe(true);
    expect(isSafeThumbnailPath('http://insecure.example/a.webp')).toBe(false);
    expect(isSafeThumbnailPath('/img/a.webp);background:url(x)')).toBe(false);

    expect(sanitizeThumbnailPath('/img/ok.webp')).toBe('/img/ok.webp');
    expect(sanitizeThumbnailPath('javascript:alert(1)')).toBe(
      '/img/thumbnails/country-visualizer.webp',
    );
  });

  it('validates positive integer IDs, usernames, and strong passwords', () => {
    expect(PositiveIntIdSchema.safeParse('42').success).toBe(true);
    expect(PositiveIntIdSchema.safeParse(0).success).toBe(false);
    expect(PositiveIntIdSchema.safeParse(-5).success).toBe(false);

    expect(AdminUsernameSchema.safeParse('leo.admin').success).toBe(true);
    expect(AdminUsernameSchema.safeParse('ab').success).toBe(false);
    expect(AdminUsernameSchema.safeParse('bad user!').success).toBe(false);

    expect(AdminPasswordSetupSchema.safeParse('Str0ng!Passw0rd').success).toBe(true);
    expect(AdminPasswordSetupSchema.safeParse('weak').success).toBe(false);
    expect(AdminPasswordSetupSchema.safeParse('alllowercase123!').success).toBe(false);

    expect(
      AdminLoginSchema.safeParse({ username: 'admin', password: 'secret' }).success,
    ).toBe(true);
    expect(
      AdminSetupSchema.safeParse({
        username: 'leo.admin',
        password: 'Str0ng!Passw0rd',
        confirmPassword: 'Str0ng!Passw0rd',
      }).success,
    ).toBe(true);
    expect(
      AdminSetupSchema.safeParse({
        username: 'leo.admin',
        password: 'Str0ng!Passw0rd',
        confirmPassword: 'Mismatch!Passw0rd',
      }).success,
    ).toBe(false);
  });

  it('allows optional city/region in ContactSettingsSchema and optional url in ProjectSchema', () => {
    const contactResult = ContactSettingsSchema.safeParse({
      intro: 'À la recherche d’une alternance DevOps.',
      email: 'contact@leomurail.fr',
      city: '',
      region: '',
      responseDelay: 'Sous 24 à 48h ouvrées',
    });
    expect(contactResult.success).toBe(true);

    expect(
      ProjectSchema.safeParse({
        name: 'Astro Mail',
        slug: 'astro-mail',
        url: '',
        desc: 'Description',
        category_id: 1,
        thumbnail_id: 1,
      }).success,
    ).toBe(true);

    expect(
      ProjectSchema.safeParse({
        name: 'Bad URL Project',
        slug: 'bad-url',
        url: 'javascript:alert(1)',
        desc: 'Description',
        category_id: 1,
        thumbnail_id: 1,
      }).success,
    ).toBe(false);
  });
});
