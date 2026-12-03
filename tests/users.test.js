const request = require('supertest');
const app = require('../src/app');
const { pool, initDb } = require('../src/db');

const testUser = {
  name: 'Test User',
  email: 'integration.test@example.com',
  password: 'secret123',
};

beforeAll(async () => {
  await initDb();
});

// remove test data after every test
afterEach(async () => {
  await pool.query('DELETE FROM users WHERE email = $1', [testUser.email]);
});

afterAll(async () => {
  await pool.end();
});

describe('POST /users', () => {
  test('creates a user and stores it in the database', async () => {
    const res = await request(app).post('/users').send(testUser);

    expect(res.status).toBe(201);
    expect(res.body.email).toBe(testUser.email);
    expect(res.body.password_hash).toBeUndefined();

    // check the real database directly
    const dbResult = await pool.query('SELECT * FROM users WHERE email = $1', [
      testUser.email,
    ]);

    expect(dbResult.rows.length).toBe(1);
    expect(dbResult.rows[0].name).toBe(testUser.name);
    expect(dbResult.rows[0].password_hash).not.toBe(testUser.password);
  });

  test('returns 400 when required fields are missing', async () => {
    const res = await request(app).post('/users').send({ name: 'No Email' });

    expect(res.status).toBe(400);
  });

  test('returns 409 when email is already registered', async () => {
    await request(app).post('/users').send(testUser);
    const res = await request(app).post('/users').send(testUser);

    expect(res.status).toBe(409);
  });
});
