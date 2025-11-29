const request = require('supertest');
const express = require('express');
const { login } = require('../auth/users');

const app = express();
app.use(express.json());
app.post('/login', login);

describe('Auth Routes', () => {
  test('POST /login - should return token for valid credentials', async () => {
    const res = await request(app).post('/login').send({ username: 'admin', password: 'adminpass' });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  test('POST /login - should return 401 for invalid credentials', async () => {
    const res = await request(app).post('/login').send({ username: 'admin', password: 'wrong' });
    expect(res.status).toBe(401);
  });
});