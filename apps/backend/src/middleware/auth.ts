import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env';

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Missing Authorization' });

  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    // attach payload to request under authPayload and user for compatibility
    (req as any).authPayload = payload;
    (req as any).user = payload;
    next();
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('auth error', { authHeader: auth, tokenSample: token?.slice?.(0,8), err: (err as any)?.message });
    return res.status(401).json({ error: 'Invalid token' });
  }
}

export default authMiddleware;
