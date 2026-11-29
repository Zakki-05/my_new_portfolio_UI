import { useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '';

export function useAnalytics() {
  const track = useCallback(
    (event: string, properties?: Record<string, unknown>) => {
      if (!API_BASE) return;
      fetch(`${API_BASE}/api/v1/analytics/event`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event,
          properties: properties ?? {},
          url: window.location.href,
          referrer: document.referrer,
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {
        /* silently ignore */
      });
    },
    []
  );

  return { track };
}
