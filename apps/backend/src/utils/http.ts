import { Response } from 'express';

export function ok(res: Response, data: any) {
  return res.status(200).json({ data });
}

export function created(res: Response, data: any) {
  return res.status(201).json({ data });
}

export default { ok, created };
