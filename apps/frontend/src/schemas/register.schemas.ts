// Zod schema for frontend register form (mirrors backend validation)
import { z } from 'zod';

const name = z.string().trim().min(1).max(80);

export const registerSchema = z.object({
  firstName: name,
  lastName: name,
  email: z.string().trim().email().transform((s) => s.toLowerCase()),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .refine((p) => /[A-Za-z]/.test(p) && /\d/.test(p), 'Password must include letters and numbers'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
