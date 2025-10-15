export interface UserProfile {
  id: string;
  name?: string;
  bio?: string;
}

export interface Repo {
  id: number | string;
  name: string;
  full_name?: string;
  html_url: string;
  description?: string;
  stargazers_count?: number;
  forks_count?: number;
  language?: string;
  updated_at?: string;
}
