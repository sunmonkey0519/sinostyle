import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { prisma } from '@/lib/db';

const BASE_URL = 'http://localhost:3000';

describe('Authentication', () => {
  const testUserEmail = `test-auth-${Date.now()}@example.com`;

  afterAll(async () => {
    // Cleanup test user
    await prisma.user.deleteMany({
      where: { email: testUserEmail },
    });
  });

  describe('POST /api/auth/register', () => {
    it('should register new user with valid data', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: testUserEmail,
          password: 'test123',
          firstName: 'Test',
          lastName: 'User',
        }),
      });

      expect(res.status).toBe(201);
      const data = await res.json();
      expect(data).toHaveProperty('id');
      expect(data.email).toBe(testUserEmail);
    });

    it('should return 400 for duplicate email', async () => {
      // Try to register the same email again
      const res = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: testUserEmail,
          password: 'test123',
          firstName: 'Test',
          lastName: 'User',
        }),
      });

      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.error).toBe('Email already registered');
    });

    it('should return 400 for missing email', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: 'test123',
        }),
      });

      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.error).toBe('Email and password are required');
    });

    it('should return 400 for missing password', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'some-email@example.com',
        }),
      });

      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.error).toBe('Email and password are required');
    });
  });

  describe('POST /api/auth/[...nextauth]', () => {
    it('should return unauthorized for non-existent email', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/callback/credentials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'nonexistent@example.com',
          password: 'test123',
        }),
      });

      // NextAuth returns redirect or error for invalid credentials
      // Status may vary based on configuration
      expect([401, 302, 400]).toContain(res.status);
    });

    it('should return unauthorized for wrong password', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/callback/credentials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: testUserEmail,
          password: 'wrongpassword',
        }),
      });

      expect([401, 302, 400]).toContain(res.status);
    });
  });
});

describe('Middleware Protection', () => {
  it('should redirect unauthenticated /admin request to /login', async () => {
    const res = await fetch(`${BASE_URL}/admin`, {
      method: 'GET',
      redirect: 'manual',
    });

    // Should redirect (302) to login
    expect([302, 307]).toContain(res.status);
  });

  it('should redirect unauthenticated /user request to /login', async () => {
    const res = await fetch(`${BASE_URL}/user`, {
      method: 'GET',
      redirect: 'manual',
    });

    expect([302, 307]).toContain(res.status);
  });
});