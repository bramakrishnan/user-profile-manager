import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Repo } from '@/types';
import { Github } from 'lucide-react';

async function fetchRepos(username: string, page: number, per_page: number, sort: string) {
  const { data } = await api.get('/github/repos', { params: { username, page, per_page, sort } });
  // backend returns { repos: [...] } — normalize to array for the UI
  return data?.repos ?? data;
}

export default function GitHubRepos() {
  const [username, setUsername] = useState('vercel');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sort, setSort] = useState<'full_name'|'created'|'updated'|'pushed'>('updated');

  const queryKey = ['github', username, page, perPage, sort];
  const { data, error, isLoading, refetch, isFetching } = useQuery(queryKey, () => fetchRepos(username, page, perPage, sort), {
    keepPreviousData: true,
    enabled: !!username,
  });

  // data is normalized by fetchRepos to be an array of repos
  const items: Repo[] = data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center gap-2 rounded-2xl bg-white p-3 shadow-soft w-full">
          <Github className="h-5 w-5 text-gray-600" />
          <input
            value={username}
            onChange={e=>setUsername(e.target.value)}
            placeholder="github username"
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <select
            value={perPage}
            onChange={e=>setPerPage(Number(e.target.value))}
            className="rounded-xl border px-3 py-2"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <select
            value={sort}
            onChange={e=>setSort(e.target.value as any)}
            className="rounded-xl border px-3 py-2"
          >
            <option value="updated">updated</option>
            <option value="full_name">full_name</option>
            <option value="created">created</option>
            <option value="pushed">pushed</option>
          </select>
          <button
            onClick={()=>{ setPage(1); refetch(); }}
            className="rounded-xl bg-brand-navy px-4 py-2 text-white hover:opacity-90"
          >
            Search
          </button>
        </div>
      </div>

      {isLoading || isFetching ? (
        <div className="rounded-2xl bg-white p-6 shadow-soft">Loading…</div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{(error as any).response?.data?.error || (error as any).message}</div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-soft">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 text-left text-sm font-medium text-gray-600">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Stars</th>
                <th className="px-4 py-3">Forks</th>
                <th className="px-4 py-3">Lang</th>
                <th className="px-4 py-3">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {items.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <a href={r.html_url} target="_blank" rel="noreferrer" className="font-medium text-brand-navy hover:underline">{r.name}</a>
                    {r.description && (
                      <div className="max-w-[520px] truncate text-xs text-gray-500">{r.description}</div>
                    )}
                  </td>
                  <td className="px-4 py-3">{r.stargazers_count}</td>
                  <td className="px-4 py-3">{r.forks_count}</td>
                  <td className="px-4 py-3">{r.language}</td>
                  <td className="px-4 py-3">{r.updated_at ? new Date(r.updated_at).toLocaleString() : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button
          disabled={page<=1}
          onClick={()=>{ setPage(p=>p-1); refetch(); }}
          className="rounded-xl border px-3 py-2 disabled:opacity-50"
        >
          Prev
        </button>
        <div className="text-sm text-gray-600">Page {page}</div>
        <button
          onClick={()=>{ setPage(p=>p+1); refetch(); }}
          className="rounded-xl border px-3 py-2"
        >
          Next
        </button>
      </div>
    </div>
  );
}
