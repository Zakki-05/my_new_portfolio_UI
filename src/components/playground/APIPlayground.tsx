import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Code2,
  CheckCircle,
  XCircle,
  Clock,
  ChevronDown,
  Copy,
  Check,
  Braces,
  Zap,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface Endpoint {
  id: string;
  method: HTTPMethod;
  path: string;
  description: string;
  body?: object;
  mockResponse: object;
  statusCode: number;
  responseTime: number; // ms
  pythonExample: string;
}

// ─── Mock Endpoints ──────────────────────────────────────────────────────────

const endpoints: Endpoint[] = [
  {
    id: 'health',
    method: 'GET',
    path: '/api/v1/health',
    description: 'Check API health & server status',
    mockResponse: {
      status: 'healthy',
      version: '1.0.0',
      uptime: '99.9%',
      timestamp: new Date().toISOString(),
    },
    statusCode: 200,
    responseTime: 12,
    pythonExample: `import httpx

response = httpx.get("https://api.zakki.dev/api/v1/health")
print(response.json())
# {'status': 'healthy', 'version': '1.0.0', 'uptime': '99.9%'}`,
  },
  {
    id: 'profile',
    method: 'GET',
    path: '/api/v1/profile',
    description: 'Fetch developer profile & bio',
    mockResponse: {
      name: 'Mohammad Zakki Adnaan P',
      title: 'Python Backend Developer | Full Stack Developer',
      location: 'Pernambut, Tamil Nadu, India',
      email: 'zakkiadnan05@gmail.com',
      skills: ['Python', 'FastAPI', 'Django', 'React', 'PostgreSQL'],
      available: true,
    },
    statusCode: 200,
    responseTime: 24,
    pythonExample: `import httpx

response = httpx.get("https://api.zakki.dev/api/v1/profile")
profile = response.json()
print(f"Developer: {profile['name']}")
print(f"Skills: {', '.join(profile['skills'])}")`,
  },
  {
    id: 'contact',
    method: 'POST',
    path: '/api/v1/contact',
    description: 'Send a contact message',
    body: {
      name: 'Jane Recruiter',
      email: 'jane@techcorp.com',
      subject: 'Full Stack Developer Opportunity',
      message: 'Hi Zakki, we have an exciting role for you!',
    },
    mockResponse: {
      success: true,
      message: 'Your message has been received. Zakki will respond within 24h.',
      reference: 'MSG-2024-001',
    },
    statusCode: 201,
    responseTime: 87,
    pythonExample: `import httpx

response = httpx.post(
    "https://api.zakki.dev/api/v1/contact",
    json={
        "name": "Jane Recruiter",
        "email": "jane@techcorp.com",
        "subject": "Full Stack Developer Opportunity",
        "message": "Hi Zakki, we have an exciting role for you!"
    }
)
print(response.json())`,
  },
  {
    id: 'github',
    method: 'GET',
    path: '/api/v1/github/stats',
    description: 'Get cached GitHub activity statistics',
    mockResponse: {
      user: {
        login: 'Zakki-05',
        public_repos: 15,
        followers: 20,
        following: 30,
      },
      total_stars: 42,
      top_languages: ['Python', 'JavaScript', 'TypeScript', 'HTML'],
      cached_at: new Date().toISOString(),
    },
    statusCode: 200,
    responseTime: 18,
    pythonExample: `import httpx

response = httpx.get("https://api.zakki.dev/api/v1/github/stats")
stats = response.json()
print(f"Repos: {stats['user']['public_repos']}")
print(f"Top languages: {stats['top_languages']}") `,
  },
  {
    id: 'chat',
    method: 'POST',
    path: '/api/v1/chat',
    description: 'Ask the AI assistant about Zakki',
    body: {
      message: 'What technologies does Zakki specialise in?',
    },
    mockResponse: {
      type: 'sse_stream',
      note: 'Response streamed as Server-Sent Events',
      sample_chunk: {
        text: 'Zakki specialises in Python backend development using FastAPI and Django…',
      },
    },
    statusCode: 200,
    responseTime: 320,
    pythonExample: `import httpx

with httpx.stream(
    "POST",
    "https://api.zakki.dev/api/v1/chat",
    json={"message": "What technologies does Zakki specialise in?"},
) as response:
    for line in response.iter_lines():
        if line.startswith("data: "):
            import json
            chunk = json.loads(line[6:])
            print(chunk.get("text", ""), end="", flush=True)`,
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const methodColors: Record<HTTPMethod, string> = {
  GET: 'text-green-400 bg-green-500/10 border-green-500/30',
  POST: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  PUT: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  PATCH: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  DELETE: 'text-red-400 bg-red-500/10 border-red-500/30',
};

const statusColor = (code: number) => {
  if (code >= 200 && code < 300) return 'text-green-400';
  if (code >= 400 && code < 500) return 'text-orange-400';
  if (code >= 500) return 'text-red-400';
  return 'text-text-secondary';
};

function useCopyToClipboard() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);
  return { copied, copy };
}

// ─── Component ───────────────────────────────────────────────────────────────

export function APIPlayground() {
  const [selected, setSelected] = useState<Endpoint>(endpoints[0]);
  const [response, setResponse] = useState<object | null>(null);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'response' | 'python'>('response');

  const { copied: copiedResponse, copy: copyResponse } = useCopyToClipboard();
  const { copied: copiedPython, copy: copyPython } = useCopyToClipboard();

  const runRequest = useCallback(async () => {
    setRunning(true);
    setResponse(null);
    setElapsed(null);
    // Simulate network delay
    await new Promise((r) => setTimeout(r, selected.responseTime + Math.random() * 20));
    setResponse(selected.mockResponse);
    setElapsed(selected.responseTime);
    setRunning(false);
  }, [selected]);

  const responseJson = response ? JSON.stringify(response, null, 2) : '';

  return (
    <section
      id="playground"
      className="section-padding bg-bg-primary"
      aria-label="Interactive API Playground"
    >
      <div className="container-width">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Live API Explorer
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            Interactive{' '}
            <span className="gradient-text">API Playground</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Explore the portfolio backend API built with FastAPI &amp; Python.
            Click any endpoint to see live mock responses and Python examples.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Endpoint List — left panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-2"
          >
            <p className="text-xs font-semibold text-text-secondary uppercase tracking-widest mb-3">
              Endpoints
            </p>
            {endpoints.map((ep) => (
              <button
                key={ep.id}
                onClick={() => {
                  setSelected(ep);
                  setResponse(null);
                  setElapsed(null);
                  setActiveTab('response');
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                  selected.id === ep.id
                    ? 'bg-bg-surface border-neon-cyan/40 shadow-neon-cyan/10 shadow-lg'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/15 hover:bg-white/[0.04]'
                }`}
                aria-pressed={selected.id === ep.id}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded border font-mono shrink-0 ${methodColors[ep.method]}`}
                  >
                    {ep.method}
                  </span>
                  <span className="text-sm text-text-primary font-mono truncate">
                    {ep.path}
                  </span>
                </div>
                <p className="text-xs text-text-secondary mt-1 ml-0 pl-0">
                  {ep.description}
                </p>
              </button>
            ))}
          </motion.div>

          {/* Request + Response — right panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 flex flex-col gap-4"
          >
            {/* Request bar */}
            <div className="rounded-xl bg-bg-surface border border-white/10 p-4">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`text-sm font-bold px-2.5 py-1 rounded border font-mono ${methodColors[selected.method]}`}
                >
                  {selected.method}
                </span>
                <code className="flex-1 text-sm text-text-secondary font-mono truncate">
                  {selected.path}
                </code>
              </div>

              {selected.body && (
                <div className="mb-3">
                  <p className="text-xs text-text-secondary mb-1">
                    Request body:
                  </p>
                  <pre className="text-xs text-neon-cyan/80 bg-black/30 rounded-lg p-3 overflow-auto max-h-28 font-mono leading-relaxed">
                    {JSON.stringify(selected.body, null, 2)}
                  </pre>
                </div>
              )}

              <button
                onClick={runRequest}
                disabled={running}
                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-electric-blue to-neon-cyan text-white text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {running ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Send Request
                  </>
                )}
              </button>
            </div>

            {/* Response area */}
            <div className="rounded-xl bg-bg-surface border border-white/10 overflow-hidden flex-1 min-h-[320px]">
              {/* Tabs */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
                <div className="flex gap-1">
                  {(['response', 'python'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                        activeTab === tab
                          ? 'bg-white/10 text-text-primary'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {tab === 'response' ? (
                        <Braces className="w-3.5 h-3.5" />
                      ) : (
                        <Code2 className="w-3.5 h-3.5" />
                      )}
                      {tab === 'response' ? 'Response' : 'Python'}
                    </button>
                  ))}
                </div>

                {/* Status + meta */}
                <div className="flex items-center gap-3 text-xs">
                  {response && (
                    <>
                      <span className={`flex items-center gap-1 ${statusColor(selected.statusCode)}`}>
                        {selected.statusCode < 400 ? (
                          <CheckCircle className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        {selected.statusCode}
                      </span>
                      <span className="flex items-center gap-1 text-text-secondary">
                        <Clock className="w-3.5 h-3.5" />
                        {elapsed}ms
                      </span>
                      <button
                        onClick={() =>
                          activeTab === 'response'
                            ? copyResponse(responseJson)
                            : copyPython(selected.pythonExample)
                        }
                        className="flex items-center gap-1 text-text-secondary hover:text-text-primary transition-colors"
                        aria-label="Copy to clipboard"
                      >
                        {(activeTab === 'response' ? copiedResponse : copiedPython) ? (
                          <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Tab content */}
              <div className="p-4 h-full">
                <AnimatePresence mode="wait">
                  {!response && !running && (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-48 text-text-secondary"
                    >
                      <ChevronDown className="w-6 h-6 mb-2 opacity-40" />
                      <p className="text-sm">
                        Press <strong>Send Request</strong> to see the response
                      </p>
                    </motion.div>
                  )}

                  {running && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-48 text-text-secondary gap-3"
                    >
                      <span className="w-8 h-8 border-2 border-white/10 border-t-neon-cyan rounded-full animate-spin" />
                      <p className="text-sm">Waiting for response…</p>
                    </motion.div>
                  )}

                  {response && activeTab === 'response' && (
                    <motion.pre
                      key="response"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-green-300 font-mono leading-relaxed overflow-auto max-h-72 whitespace-pre-wrap"
                    >
                      {responseJson}
                    </motion.pre>
                  )}

                  {response && activeTab === 'python' && (
                    <motion.pre
                      key="python"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-neon-cyan/90 font-mono leading-relaxed overflow-auto max-h-72 whitespace-pre-wrap"
                    >
                      {selected.pythonExample}
                    </motion.pre>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* FastAPI badge */}
            <p className="text-xs text-text-secondary text-center">
              Powered by{' '}
              <span className="text-neon-cyan font-semibold">FastAPI</span> ·
              Responses are mock data for demonstration
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
