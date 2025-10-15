import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { randomBytes } from 'crypto';

function makeRequestId() {
  return randomBytes(6).toString('hex');
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  // Zod validation errors -> 400 with field details
  if (err instanceof ZodError) {
    const details = err.errors.map((e) => ({ path: e.path.join('.'), message: e.message }));
    return res.status(400).json({ error: 'Invalid request', details });
  }

  const requestId = makeRequestId();
  // unknown errors -> 500 with requestId
  if (!err.status || err.status >= 500) {
    // eslint-disable-next-line no-console
    console.error({ requestId, err });
    const payload: any = { error: 'Internal Server Error', requestId };
    // include stack in non-production for debugging
    if (process.env.NODE_ENV !== 'production') payload.stack = err.stack;
    return res.status(500).json(payload);
  }

  // handled errors (have status)
  const status = err.status || 500;
  const message = err.message || 'Error';
  res.status(status).json({ error: message });
}

export default errorHandler;
