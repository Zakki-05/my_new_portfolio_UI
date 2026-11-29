import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: `${API_BASE}/api/v1`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// Response interceptor — handle rate limiting gracefully
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 429) {
      console.warn('[API] Rate limited — please slow down requests.');
    }
    return Promise.reject(error);
  }
);

// ─── Typed API surface ──────────────────────────────────────────────────────

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export const api = {
  health: () => apiClient.get<{ status: string }>('/health'),

  getProfile: () => apiClient.get('/profile'),

  getGitHubStats: () => apiClient.get('/github/stats'),

  sendContact: (data: ContactPayload) => apiClient.post('/contact', data),

  trackEvent: (event: string, properties?: Record<string, unknown>) =>
    apiClient.post('/analytics/event', { event, properties }).catch(() => null),

  getPosts: () => apiClient.get('/blog/posts'),
  getPost: (slug: string) => apiClient.get(`/blog/posts/${slug}`),

  // Streaming chat — returns a ReadableStream via fetch (not axios)
  streamChat: async (message: string, onChunk: (text: string) => void) => {
    const res = await fetch(`${API_BASE}/api/v1/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!res.ok || !res.body) throw new Error('Chat stream failed');
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      // SSE format: "data: <json>\n\n"
      const lines = chunk.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const payload = JSON.parse(line.slice(6));
            if (payload.text) onChunk(payload.text);
          } catch {
            // ignore parse errors on SSE boundaries
          }
        }
      }
    }
  },
};
