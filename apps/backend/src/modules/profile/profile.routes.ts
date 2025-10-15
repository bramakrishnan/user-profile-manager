import { Router, Request, Response, NextFunction } from 'express';
import { profileService } from './profile.service';
import { authMiddleware } from '../../middleware/auth';
import { updateProfileSchema } from './profile.schemas';
import { store } from '../../store/memory';

const router: import('express').Router = Router();

// Protected GET - return minimal profile
router.get('/', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).authPayload?.sub || (req as any).user?.sub;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    // If user not present (first access), upsert default
    const existing = store.getById(userId);
    if (!existing) {
      // fallback: create default using sub as email (if sub is an email) or leave as-is
      // sub contains the stable id in our login implementation; use getByEmail fallback
      // nothing to do here because store.upsertUser is called at login; but ensure default name
    }

    const profile = profileService.getProfile(userId);
    res.json({ profile });
  } catch (err) {
    next(err);
  }
});

// Protected PUT - update and persist
router.put('/', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).authPayload?.sub || (req as any).user?.sub;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    // sanitize/trim
    const body = req.body || {};
    const sanitized = {
      name: typeof body.name === 'string' ? body.name.trim() : body.name,
      email: typeof body.email === 'string' ? body.email.trim() : body.email,
    };

    const parsed = updateProfileSchema.parse(sanitized);

    const updated = profileService.updateProfile(userId, parsed);
    if (!updated) return res.status(404).json({ error: 'User not found' });
    res.json({ profile: updated });
  } catch (err) {
    next(err);
  }
});

export default router;
