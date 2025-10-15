import request from 'supertest';
import { createServer } from '../app';

describe('profile', () => {
  const app = createServer();

  it('PUT /api/v1/profile rejects invalid name (too short)', async () => {
    // need auth token first
    const login = await request(app).post('/api/v1/auth/login').send({ email: 'tester@example.com' });
    const token = login.body.token;

    const res = await request(app)
      .put('/api/v1/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'A', email: 'tester@example.com' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid request');
  });
});
