import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from '@/lib/api';
import { UserProfile } from '@/types';
import FormField from '@/components/FormField';
import { updateProfileSchema, type UpdateProfileInput } from '@/schemas/profile.schemas';

type FormData = UpdateProfileInput;

export default function ProfilePage() {
  const [initial, setInitial] = useState<UserProfile | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(updateProfileSchema) });

  useEffect(() => {
    api.get('/profile').then(r => { setInitial(r.data.profile || r.data); reset(r.data.profile || r.data); });
  }, [reset]);

  const onSubmit = async (data: FormData) => {
    const r = await api.put('/profile', data);
    setMessage('Saved successfully');
    const updated = r.data.profile || r.data;
    setInitial(updated);
    reset(updated);
    setEditing(false);
    setTimeout(() => setMessage(null), 1500);
  };

  if (!initial) return <div>Loading…</div>;

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-2xl bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Your Profile</h2>
          {!editing ? (
            <button onClick={() => setEditing(true)} className="text-sm text-blue-600 underline">Edit</button>
          ) : (
            <button onClick={() => { reset(initial); setEditing(false); }} className="text-sm text-gray-600">Cancel</button>
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <FormField label="Name" error={errors.name}>
            <input {...register('name')}
              readOnly={!editing}
              className={`w-full rounded-xl border px-3 py-2 outline-none ${editing ? 'focus:ring-2 focus:ring-brand-orange' : 'bg-gray-50'}`} />
          </FormField>
          <FormField label="Email" error={errors.email}>
            <input type="email" {...register('email')}
              readOnly={!editing}
              className={`w-full rounded-xl border px-3 py-2 outline-none ${editing ? 'focus:ring-2 focus:ring-brand-orange' : 'bg-gray-50'}`} />
          </FormField>

          {editing && (
            <div className="flex items-center gap-3">
              <button disabled={isSubmitting}
                className="inline-flex items-center rounded-xl bg-brand-orange px-4 py-2 text-white hover:opacity-90 disabled:opacity-60">
                {isSubmitting ? 'Saving…' : 'Save changes'}
              </button>
              {message && <div className="text-sm text-green-700">{message}</div>}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
