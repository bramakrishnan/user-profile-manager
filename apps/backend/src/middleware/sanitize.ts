import { Request, Response, NextFunction } from 'express';

function sanitizeValue(value: any): any {
  if (typeof value === 'string') {
    // trim and remove control chars
    return value.trim().replace(/[\x00-\x1F\x7F]/g, '');
  }
  if (Array.isArray(value)) return value.map(sanitizeValue);
  if (value && typeof value === 'object') {
    const out: any = {};
    for (const k of Object.keys(value)) out[k] = sanitizeValue(value[k]);
    return out;
  }
  return value;
}

export function sanitizeMiddleware(req: Request, res: Response, next: NextFunction) {
  req.body = sanitizeValue(req.body);
  req.query = sanitizeValue(req.query) as any;
  req.params = sanitizeValue(req.params) as any;
  next();
}

export default sanitizeMiddleware;
