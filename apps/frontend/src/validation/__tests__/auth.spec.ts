import { loginSchema, signupSchema } from '../auth';

describe('auth validation schemas', () => {
  test('login empty fields', () => {
    const result = loginSchema.safeParse({ email: '', password: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      const issues = result.error.format();
      expect(issues.email?._errors[0]).toBe('Email is required.');
      expect(issues.password?._errors[0]).toBe('Password is required.');
    }
  });

  test('login invalid email', () => {
    const result = loginSchema.safeParse({ email: 'not-an-email', password: 'abc' });
    expect(result.success).toBe(false);
    if (!result.success) {
      const issues = result.error.format();
      expect(issues.email?._errors[0]).toBe('Enter a valid email address.');
    }
  });

  test('signup empty fields', () => {
    const result = signupSchema.safeParse({ firstName: '', lastName: '', email: '', password: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      const issues = result.error.format();
      expect(issues.firstName?._errors[0]).toBe('First name is required.');
      expect(issues.lastName?._errors[0]).toBe('Last name is required.');
      expect(issues.email?._errors[0]).toBe('Email is required.');
      expect(issues.password?._errors[0]).toBe('Password is required.');
    }
  });

  test('signup weak password', () => {
    const result = signupSchema.safeParse({ firstName: 'A', lastName: 'B', email: 'a@b.com', password: 'short' });
    expect(result.success).toBe(false);
    if (!result.success) {
      const issues = result.error.format();
      expect(issues.password?._errors[0]).toBe('Password must be at least 8 characters and include a letter and a number.');
    }
  });
});
