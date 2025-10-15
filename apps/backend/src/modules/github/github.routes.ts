import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { githubService } from './github.service';
import { githubUserSchema } from './github.schemas';

const router: import('express').Router = Router();

const querySchema = z.object({
  username: z.string().min(1),
  page: z.coerce.number().int().min(1).default(1),
  per_page: z.coerce.number().int().min(5).max(100).default(10),
  sort: z.enum(['full_name', 'created', 'updated', 'pushed']).default('updated'),
});

router.get('/repos', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = querySchema.parse(req.query);
    const data = await githubService.getRepos(parsed.username, parsed.page, parsed.per_page, parsed.sort);
    return res.json({ repos: data });
  } catch (err: any) {
    // If service threw our custom 429 error with JSON payload
    if (err && (err as any).status === 429) {
      try {
        const payload = JSON.parse(err.message);
        return res.status(429).json({ message: payload.message, retryAfter: payload.retryAfter });
      } catch (_) {
        return res.status(429).json({ message: 'Rate limited', retryAfter: undefined });
      }
    }
    return next(err);
  }
});

// GET /github/public-repos - return slim list for a hardcoded user
router.get('/public-repos', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const username = 'bramakrishnan';
    const data = await githubService.getRepos(username, 1, 100, 'updated');
    // ensure slim shape
    const slim = (data || []).map((r: any) => ({
      id: r.id,
      name: r.name,
      html_url: r.html_url,
      description: r.description,
      language: r.language,
      stargazers_count: r.stargazers_count,
      updated_at: r.updated_at,
    }));
    res.json({ repos: slim });
  } catch (err) {
    next(err);
  }
});

router.get('/users/:username', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username } = githubUserSchema.parse(req.params);
    const data = await githubService.getUser(username);
    res.json({ data });
  } catch (err) {
    next(err);
  }
});

export default router;
