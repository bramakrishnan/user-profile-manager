import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import FormField from '@/components/FormField';
import { useAuth } from '@/auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { loginSchema, type LoginInput } from '@/validation/auth';

function Spinner({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" stroke="#fff">
      <g fill="none" fillRule="evenodd">
        <g transform="translate(1 1)" strokeWidth="2">
          <circle strokeOpacity=".3" cx="18" cy="18" r="18" />
          <path d="M36 18c0-9.94-8.06-18-18-18">
            <animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="1s" repeatCount="indefinite" />
          </path>
        </g>
      </g>
    </svg>
  );
}

type FormData = LoginInput;

export default function Login() {
  const [serverError, setServerError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, trigger } = useForm<FormData>({ resolver: zodResolver(loginSchema), mode: 'onBlur' });
  const { login } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    try {
      await login(data.email, data.password);
      nav('/dashboard');
    } catch (err: any) {
      // axios errors include response
      const msg = err?.response?.data?.error || err?.response?.data?.message || err?.message || 'Login failed';
      setServerError(String(msg));
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="mb-6 text-2xl font-semibold">Sign in</h2>
        {serverError && <div className="mb-3 text-sm text-red-700">{serverError}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <FormField label="Email" error={errors.email} htmlFor="email">
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              onBlur={() => trigger('email')}
              className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-brand-orange ${errors.email ? 'border-red-500 ring-red-100' : ''}`}
            />
          </FormField>

          <FormField label="Password" error={errors.password} htmlFor="password">
            <input
              id="password"
              type="password"
              {...register('password')}
              aria-invalid={errors.password ? 'true' : 'false'}
              aria-describedby={errors.password ? 'password-error' : undefined}
              onBlur={() => trigger('password')}
              className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-brand-orange ${errors.password ? 'border-red-500 ring-red-100' : ''}`}
            />
          </FormField>
          <button disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center rounded-xl bg-brand-navy px-4 py-2 text-white hover:opacity-90 disabled:opacity-60">
            {isSubmitting ? (<><Spinner className="mr-2" />Signing in…</>) : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
