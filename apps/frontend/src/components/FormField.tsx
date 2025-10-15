import { FieldError } from 'react-hook-form';
import { PropsWithChildren } from 'react';

export default function FormField({
  label, error, hint, children, htmlFor,
}: PropsWithChildren<{ label: string; error?: FieldError; hint?: string; htmlFor?: string }>) {
  return (
    <div className="mb-4">
      <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      {children}
      {hint && <div className="mt-1 text-xs text-gray-500">{hint}</div>}
      {error && <div className="mt-1 text-sm text-red-600">{error.message}</div>}
    </div>
  );
}
