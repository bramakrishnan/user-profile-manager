import axios, { AxiosError } from 'axios';
import NodeCache from 'node-cache';
import { GITHUB_API_BASE } from '../../config/env';

const cache = new NodeCache({ stdTTL: 60 }); // 60 seconds

export const githubService = {
  getUser: async (username: string) => {
    const url = `${GITHUB_API_BASE}/users/${username}`;
    const res = await axios.get(url, { headers: { 'User-Agent': 'upm' } });
    return res.data;
  },

  getRepos: async (username: string, page = 1, per_page = 10, sort = 'updated') => {
    const key = `${username}|${page}|${per_page}|${sort}`;
    const cached = cache.get(key);
    if (cached) return cached as any;

    try {
      const url = `${GITHUB_API_BASE}/users/${username}/repos`;
      const res = await axios.get(url, {
        headers: { 'User-Agent': 'upm' },
        params: { page, per_page, sort },
      });

      const normalized = (res.data || []).map((r: any) => ({
        id: r.id,
        name: r.name,
        html_url: r.html_url,
        description: r.description,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        language: r.language,
        updated_at: r.updated_at,
      }));

      cache.set(key, normalized);
      return normalized;
    } catch (err) {
      const ae = err as AxiosError;
      if (ae.response && ae.response.status === 403) {
        // GitHub rate limit; surface headers
        const headers = ae.response.headers as any;
        const reset = headers['x-ratelimit-reset'];
        const now = Math.floor(Date.now() / 1000);
        const retryAfter = reset ? Math.max(0, Number(reset) - now) : undefined;
        const message = 'GitHub rate limit exceeded';
        const payload: any = { message };
        if (retryAfter !== undefined) payload.retryAfter = retryAfter;
        const error = new Error(JSON.stringify(payload));
        (error as any).status = 429;
        throw error;
      }
      throw err;
    }
  },
};

export default githubService;
