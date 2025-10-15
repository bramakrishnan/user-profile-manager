import { z } from 'zod';

// Login schema
export const loginSchema = z.object({
  email: z.string().nonempty({ message: 'Email is required.' }).email({ message: 'Enter a valid email address.' }),
  password: z.string().nonempty({ message: 'Password is required.' }),
});

export type LoginInput = z.infer<typeof loginSchema>;

// Signup / Register schema
export const signupSchema = z.object({
  firstName: z.string().max(80).transform((s) => s.trim()).refine((s) => s.length > 0, { message: 'First name is required.' }),
  lastName: z.string().max(80).transform((s) => s.trim()).refine((s) => s.length > 0, { message: 'Last name is required.' }),
  email: z.string().nonempty({ message: 'Email is required.' }).email({ message: 'Enter a valid email address.' }),
  password: z.string()
    .nonempty({ message: 'Password is required.' })
    .refine((p) => p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p), {
      message: 'Password must be at least 8 characters and include a letter and a number.',
    }),
});

export type SignupInput = z.infer<typeof signupSchema>;
