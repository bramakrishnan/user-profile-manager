import request from 'supertest';
import { createServer } from '../app';

describe('auth', () => {
  const app = createServer();

  it('POST /api/v1/auth/login returns token for valid email', async () => {
    const res = await request(app).post('/api/v1/auth/login').send({ email: 'test@example.com' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.user).toBeDefined();
    expect(res.body.user.email).toBe('test@example.com');
  });
});
