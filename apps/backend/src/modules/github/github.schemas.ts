import { z } from 'zod';

export const githubUserSchema = z.object({ username: z.string().min(1) });
