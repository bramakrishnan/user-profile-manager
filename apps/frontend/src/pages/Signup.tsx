import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema, type SignupInput } from '@/validation/auth';
import FormField from '@/components/FormField';
import { api } from '@/lib/api';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, trigger } = useForm<SignupInput>({ resolver: zodResolver(signupSchema), mode: 'onBlur' });
  const nav = useNavigate();

  const onSubmit = async (data: SignupInput) => {
    setServerError(null);
    try {
      await api.post('/auth/register', data);
      // show success message then redirect to login
      setServerError(null);
      setSuccess('Account created — redirecting to login...');
      setTimeout(() => nav('/login'), 1500);
    } catch (err: any) {
      setServerError(err?.response?.data?.error || err?.message || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="mb-4 text-2xl font-semibold">Sign up</h2>
        {serverError && <div className="mb-3 text-sm text-red-700">{serverError}</div>}
        {success && <div className="mb-3 text-sm text-green-700">{success}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <FormField label="First name" error={errors.firstName} htmlFor="firstName">
            <input id="firstName" {...register('firstName')} aria-invalid={errors.firstName ? 'true' : 'false'} aria-describedby={errors.firstName ? 'firstName-error' : undefined} onBlur={() => trigger('firstName')} className={`w-full rounded-xl border px-3 py-2 ${errors.firstName ? 'border-red-500 ring-red-100' : ''}`} />
          </FormField>
          <FormField label="Last name" error={errors.lastName} htmlFor="lastName">
            <input id="lastName" {...register('lastName')} aria-invalid={errors.lastName ? 'true' : 'false'} aria-describedby={errors.lastName ? 'lastName-error' : undefined} onBlur={() => trigger('lastName')} className={`w-full rounded-xl border px-3 py-2 ${errors.lastName ? 'border-red-500 ring-red-100' : ''}`} />
          </FormField>
          <FormField label="Email" error={errors.email} htmlFor="email">
            <input id="email" type="email" {...register('email')} aria-invalid={errors.email ? 'true' : 'false'} aria-describedby={errors.email ? 'email-error' : undefined} onBlur={() => trigger('email')} className={`w-full rounded-xl border px-3 py-2 ${errors.email ? 'border-red-500 ring-red-100' : ''}`} />
          </FormField>
          <FormField label="Password" error={errors.password} htmlFor="password">
            <input id="password" type="password" {...register('password')} aria-invalid={errors.password ? 'true' : 'false'} aria-describedby={errors.password ? 'password-error' : undefined} onBlur={() => trigger('password')} className={`w-full rounded-xl border px-3 py-2 ${errors.password ? 'border-red-500 ring-red-100' : ''}`} />
          </FormField>
          <button disabled={isSubmitting} className="inline-flex w-full items-center justify-center rounded-xl bg-brand-navy px-4 py-2 text-white">
            {isSubmitting ? (<><svg className="mr-2" width="16" height="16" viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" stroke="#fff"><g fill="none" fillRule="evenodd"><g transform="translate(1 1)" strokeWidth="2"><circle strokeOpacity=".3" cx="18" cy="18" r="18" /><path d="M36 18c0-9.94-8.06-18-18-18"><animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="1s" repeatCount="indefinite" /></path></g></g></svg>Signing up…</>) : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
}
