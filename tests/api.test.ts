import { test, expect } from '@playwright/test';
import users from '../fixtures/users.json';

const BASE_URL = 'https://reqres.in';
const RESPONSE_TIME_LIMIT = 3000;
const API_KEY = process.env.REQRES_API_KEY ?? 'free_user_3DvqhenCuAT2Vt7WZtYTLloUttv';

test.describe('API - reqres.in', () => {

  /* Why: Verifying that the GET endpoint returns correct and complete user data is fundamental.
  If the list response is broken, any feature relying on user data will fail silently. */
  test('GET - List Users', { tag: "@smoke" }, async ({ request }) => {
    let body: any;

    await test.step('send GET request', async () => {
      const response = await request.get(`${BASE_URL}/api/users?page=2`, {
        headers: { 'x-api-key': API_KEY },
      });
      expect(response.status()).toBe(200);
      body = await response.json();
    });

    await test.step('assert total', async () => {
      expect(body.total).toBe(12);
    });

    await test.step('assert last_name of first and second user', async () => {
      expect(body.data[0].last_name).toBe('Lawson');
      expect(body.data[1].last_name).toBe('Ferguson');
    });

    await test.step('count users in data and compare to per_page', async () => {
      expect(body.data.length).toBe(body.per_page);
    });

    await test.step('assert data types (bonus)', async () => {
      expect(typeof body.page).toBe('number');
      expect(typeof body.per_page).toBe('number');
      expect(typeof body.total).toBe('number');
      expect(typeof body.total_pages).toBe('number');
      expect(Array.isArray(body.data)).toBe(true);

      const user = body.data[0];
      expect(typeof user.id).toBe('number');
      expect(typeof user.email).toBe('string');
      expect(typeof user.first_name).toBe('string');
      expect(typeof user.last_name).toBe('string');
      expect(typeof user.avatar).toBe('string');
    });
  });
});
