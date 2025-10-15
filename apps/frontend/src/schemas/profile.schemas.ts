import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
