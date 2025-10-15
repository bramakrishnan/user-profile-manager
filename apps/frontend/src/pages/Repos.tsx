import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Repo } from '@/types';
import { Github } from 'lucide-react';

export default function ReposPage() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api
      .get('/github/public-repos')
      .then((r) => {
        if (!mounted) return;
        setRepos(r.data?.repos ?? []);
      })
      .catch((e) => {
        if (!mounted) return;
        setError((e as any)?.response?.data?.message || (e as any).message || 'Failed to load repos');
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <div className="rounded-2xl bg-white p-6 shadow-soft">Loading repositories…</div>;
  }

  if (error) {
    return <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error}</div>;
  }

  if (!repos || repos.length === 0) {
    return <div className="rounded-2xl bg-white p-6 shadow-soft">No public repositories found.</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((r) => (
        <div key={r.id} className="rounded-2xl bg-white p-4 shadow-soft hover:shadow-md">
          <div className="flex items-start justify-between">
            <a href={r.html_url} target="_blank" rel="noreferrer" className="text-lg font-semibold text-brand-navy hover:underline">
              {r.name}
            </a>
            <div className="text-gray-400 ml-2">
              <Github className="h-5 w-5" />
            </div>
          </div>
          {r.description && <div className="mt-2 text-sm text-gray-600">{r.description}</div>}
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <div className="px-2 py-1 rounded-full bg-gray-100 text-xs">{r.language ?? '—'}</div>
              <div className="text-xs">⭐ {r.stargazers_count ?? 0}</div>
            </div>
            <div className="text-xs text-gray-500">Updated {r.updated_at ? new Date(r.updated_at).toLocaleDateString() : '-'}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
