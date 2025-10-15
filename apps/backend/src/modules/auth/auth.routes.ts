import { Router, Request, Response, NextFunction } from 'express';
import { loginSchema } from './auth.schemas';
import { registerSchema } from './auth.schemas';
import { authService } from './auth.service';
import { authMiddleware } from '../../middleware/auth';

const router: import('express').Router = Router();

router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = loginSchema.parse(req.body);
    const result = await authService.login(parsed.email, parsed.password);
    if (!result) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ token: result.token, user: { id: result.user.id, email: result.user.email, name: result.user.name } });
  } catch (err) {
    next(err);
  }
});

router.get('/me', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = (req as any).authPayload;
    const user = authService.me(payload);
    if (!user) return res.status(404).json({ error: 'Not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

router.post('/register', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = registerSchema.parse(req.body);
    // check duplicate
    const existing = authService.findByEmail(parsed.email);
    if (existing) return res.status(409).json({ error: 'Email already exists' });

    // create user in store
    const user = authService.register(parsed);
    res.status(201).json({ id: user.id, firstName: parsed.firstName, lastName: parsed.lastName, email: user.email, created_at: user.createdAt, updated_at: user.updatedAt });
  } catch (err) {
    next(err);
  }
});

export default router;
