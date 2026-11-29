import { useState, useEffect } from 'react';

const GITHUB_USERNAME = 'Zakki-05';
const API_BASE = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '';

export interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  name: string;
  bio: string;
  avatar_url: string;
  html_url: string;
  location: string;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
  open_issues_count: number;
}

interface UseGitHubReturn {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  totalStars: number;
}

const FALLBACK_USER: GitHubUser = {
  public_repos: 15,
  followers: 20,
  following: 30,
  name: 'Mohammad Zakki Adnaan P',
  bio: 'Python Backend Developer | Full Stack Developer 🐍',
  avatar_url: `https://avatars.githubusercontent.com/${GITHUB_USERNAME}`,
  html_url: `https://github.com/${GITHUB_USERNAME}`,
  location: 'Pernambut, Tamil Nadu, India',
  created_at: '2022-01-01T00:00:00Z',
};

export function useGitHub(): UseGitHubReturn {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        // Try backend cache first
        if (API_BASE) {
          const res = await fetch(`${API_BASE}/api/v1/github/stats`, {
            signal: AbortSignal.timeout(5000),
          });
          if (res.ok && !cancelled) {
            const data = await res.json();
            setUser(data.user ?? FALLBACK_USER);
            setRepos(data.repos ?? []);
            setLoading(false);
            return;
          }
        }

        // Direct GitHub API fallback
        const headers: Record<string, string> = {
          Accept: 'application/vnd.github.v3+json',
        };

        const [userRes, reposRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20`,
            { headers }
          ),
        ]);

        if (cancelled) return;

        if (userRes.status === 'fulfilled' && userRes.value.ok) {
          const userData: GitHubUser = await userRes.value.json();
          setUser(userData);
        } else {
          setUser(FALLBACK_USER);
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const reposData: GitHubRepo[] = await reposRes.value.json();
          setRepos(reposData.filter((r) => !r.fork));
        }

        setLoading(false);
      } catch {
        if (!cancelled) {
          setError('Could not load GitHub data');
          setUser(FALLBACK_USER);
          setLoading(false);
        }
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

  return { user, repos, loading, error, totalStars };
}
