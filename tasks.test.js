const request = require('supertest');
const express = require('express');
const tasksRoutes = require('../routes/tasks');
const { tasks } = require('../models/Task');
const { verifyToken } = require('../auth/users');

const app = express();
app.use(express.json());
app.use('/tasks', tasksRoutes);

// Mock auth middleware for tests
jest.mock('../middleware/auth', () => (req, res, next) => {
  req.user = { id: 2, role: 'user' }; // Mock user
  next();
});

describe('Task Routes', () => {
  beforeEach(() => {
    tasks.length = 0; // Clear tasks
  });

  test('GET /tasks - should return user tasks', async () => {
    tasks.push({ id: '1', title: 'Test Task', userId: 2 });
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test('POST /tasks - should create task', async () => {
    const res = await request(app).post('/tasks').send({ title: 'New Task' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('New Task');
  });

  test('POST /tasks - should handle validation error', async () => {
    const res = await request(app).post('/tasks').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Title is required');
  });

  test('GET /tasks/:id - should return task if owned', async () => {
    tasks.push({ id: '1', title: 'Test', userId: 2 });
    const res = await request(app).get('/tasks/1');
    expect(res.status).toBe(200);
  });

  test('GET /tasks/:id - should return 404 if not found', async () => {
    const res = await request(app).get('/tasks/999');
    expect(res.status).toBe(404);
  });

  test('PUT /tasks/:id - should update task', async () => {
    tasks.push({ id: '1', title: 'Old', userId: 2 });
    const res = await request(app).put('/tasks/1').send({ title: 'Updated' });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Updated');
  });

  test('DELETE /tasks/:id - should delete task', async () => {
    tasks.push({ id: '1', title: 'Test', userId: 2 });
    const res = await request(app).delete('/tasks/1');
    expect(res.status).toBe(200);
    expect(tasks).toHaveLength(0);
  });
});