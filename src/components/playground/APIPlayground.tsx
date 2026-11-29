import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Code2,
  CheckCircle,
  XCircle,
  Clock,
  Copy,
  Check,
  Braces,
  Zap,
  RotateCcw,
  Server,
} from 'lucide-react';
import { config } from '../../config';

// ─── Types ───────────────────────────────────────────────────────────────────

type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface Endpoint {
  id: string;
  method: HTTPMethod;
  path: string;
  description: string;
  body?: object;
  buildMockResponse: (parsedBody?: Record<string, unknown>) => { status: number; data: object };
  responseTime: number;
  pythonExample: string;
}

// ─── Endpoints ───────────────────────────────────────────────────────────────

const endpoints: Endpoint[] = [
  {
    id: 'health',
    method: 'GET',
    path: '/api/v1/health',
    description: 'Check API health & server status',
    buildMockResponse: () => ({
      status: 200,
      data: {
        status: 'healthy',
        service: 'Zakki Portfolio API',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
      },
    }),
    responseTime: 18,
    pythonExample: `import httpx

response = httpx.get("https://api.zakki.dev/api/v1/health")
print(response.json())`,
  },
  {
    id: 'profile',
    method: 'GET',
    path: '/api/v1/profile',
    description: 'Fetch developer profile & skills',
    buildMockResponse: () => ({
      status: 200,
      data: {
        name: 'Mohammad Zakki Adnaan P',
        title: 'Python Backend Developer | Full Stack Developer',
        location: 'Pernambut, Tamil Nadu, India',
        email: 'zakkiadnan05@gmail.com',
        skills: ['Python', 'FastAPI', 'Django', 'React.js', 'PostgreSQL', 'SQLAlchemy'],
        available: true,
      },
    }),
    responseTime: 26,
    pythonExample: `import httpx

response = httpx.get("https://api.zakki.dev/api/v1/profile")
profile = response.json()
print(f"Developer: {profile['name']}")`,
  },
  {
    id: 'contact',
    method: 'POST',
    path: '/api/v1/contact',
    description: 'Send a contact message (editable JSON)',
    body: {
      name: 'Jane Recruiter',
      email: 'jane@techcorp.com',
      subject: 'Backend Developer Role',
      message: 'Hi Zakki, we would love to schedule an interview!',
    },
    buildMockResponse: (parsed) => {
      const sender = typeof parsed?.name === 'string' && parsed.name.trim() ? parsed.name.trim() : 'Visitor';
      return {
        status: 201,
        data: {
          success: true,
          message: `Thanks ${sender}! Your message has been validated and queued.`,
          received: parsed ?? {},
          reference: `MSG-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        },
      };
    },
    responseTime: 74,
    pythonExample: `import httpx

response = httpx.post(
    "https://api.zakki.dev/api/v1/contact",
    json={
        "name": "Jane Recruiter",
        "email": "jane@techcorp.com",
        "subject": "Backend Developer Role",
        "message": "Hi Zakki, we would love to schedule an interview!"
    }
)
print(response.json())`,
  },
  {
    id: 'github',
    method: 'GET',
    path: '/api/v1/github/stats',
    description: 'Get cached GitHub activity statistics',
    buildMockResponse: () => ({
      status: 200,
      data: {
        username: 'Zakki-05',
        profile_url: 'https://github.com/Zakki-05',
        top_languages: ['Python', 'TypeScript', 'JavaScript', 'HTML/CSS'],
        cached_at: new Date().toISOString(),
      },
    }),
    responseTime: 22,
    pythonExample: `import httpx

response = httpx.get("https://api.zakki.dev/api/v1/github/stats")
print(response.json())`,
  },
  {
    id: 'chat',
    method: 'POST',
    path: '/api/v1/chat',
    description: 'Query Ask Zakki AI (editable JSON)',
    body: {
      message: 'What backend technologies does Zakki use?',
    },
    buildMockResponse: (parsed) => {
      const q = typeof parsed?.message === 'string' ? parsed.message : '';
      const lower = q.toLowerCase();
      let reply =
        'Zakki builds scalable backends with Python, FastAPI, Django, SQLAlchemy, Pydantic, and PostgreSQL.';
      if (lower.includes('project')) {
        reply =
          'His flagship project is Nexora Workforce (FastAPI + React + PostgreSQL), alongside Pernambut Hub, JobFlow, and Pernambut Connect.';
      } else if (lower.includes('educat') || lower.includes('srm') || lower.includes('mca')) {
        reply =
          'He completed his BCA at Islamiah College (Autonomous), Vaniyambadi and is pursuing an Online MCA at SRMIST.';
      }
      return {
        status: 200,
        data: {
          query: q,
          stream_mode: 'text/event-stream',
          reply,
        },
      };
    },
    responseTime: 110,
    pythonExample: `import json
import httpx

with httpx.stream(
    "POST",
    "https://api.zakki.dev/api/v1/chat",
    json={"message": "What backend technologies does Zakki use?"},
) as response:
    for line in response.iter_lines():
        if line.startswith("data: ") and line[6:] != "[DONE]":
            chunk = json.loads(line[6:])
            print(chunk.get("content", ""), end="", flush=True)`,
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
  const [bodyText, setBodyText] = useState<string>('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [response, setResponse] = useState<object | null>(() => endpoints[0].buildMockResponse().data);
  const [statusCode, setStatusCode] = useState<number>(200);
  const [responseSource, setResponseSource] = useState<'simulated' | 'live'>('simulated');
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState<number | null>(endpoints[0].responseTime);
  const [activeTab, setActiveTab] = useState<'response' | 'python'>('response');
  const [tryLiveBackend, setTryLiveBackend] = useState(false);

  const { copied: copiedResponse, copy: copyResponse } = useCopyToClipboard();
  const { copied: copiedPython, copy: copyPython } = useCopyToClipboard();

  const selectEndpoint = useCallback((ep: Endpoint) => {
    setSelected(ep);
    setBodyText(ep.body ? JSON.stringify(ep.body, null, 2) : '');
    setJsonError(null);
    setActiveTab('response');
    const initial = ep.buildMockResponse(ep.body as Record<string, unknown> | undefined);
    setResponse(initial.data);
    setStatusCode(initial.status);
    setElapsed(ep.responseTime);
    setResponseSource('simulated');
  }, []);

  useEffect(() => {
    setBodyText(endpoints[0].body ? JSON.stringify(endpoints[0].body, null, 2) : '');
  }, []);

  const runRequest = useCallback(async () => {
    let parsedBody: Record<string, unknown> | undefined;
    if (selected.body) {
      try {
        parsedBody = JSON.parse(bodyText);
        setJsonError(null);
      } catch {
        setJsonError('Invalid JSON in request body. Fix syntax before sending.');
        return;
      }
    }

    setRunning(true);
    const start = performance.now();

    // Try live FastAPI backend if toggled on and configured
    if (tryLiveBackend && config.apiBaseUrl) {
      try {
        const res = await fetch(`${config.apiBaseUrl}${selected.path}`, {
          method: selected.method,
          headers: { 'Content-Type': 'application/json' },
          body: selected.method !== 'GET' ? JSON.stringify(parsedBody) : undefined,
          signal: AbortSignal.timeout(5000),
        });
        const duration = Math.round(performance.now() - start);
        const text = await res.text();
        let data: object;
        try {
          data = JSON.parse(text);
        } catch {
          data = { raw_stream: text.slice(0, 400) };
        }
        setResponse(data);
        setStatusCode(res.status);
        setElapsed(duration);
        setResponseSource('live');
        setRunning(false);
        return;
      } catch {
        // Fall through to dynamic simulated response
      }
    }

    await new Promise((r) => setTimeout(r, selected.responseTime + Math.random() * 30));
    const mock = selected.buildMockResponse(parsedBody);
    setResponse(mock.data);
    setStatusCode(mock.status);
    setElapsed(selected.responseTime);
    setResponseSource('simulated');
    setRunning(false);
  }, [selected, bodyText, tryLiveBackend]);

  const responseJson = response ? JSON.stringify(response, null, 2) : '';

  return (
    <section
      id="playground"
      className="section-padding bg-bg-primary"
      aria-label="Interactive API Playground"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Live API Explorer
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold text-text-primary mb-4">
            Interactive{' '}
            <span className="gradient-text">API Playground</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base sm:text-lg">
            Test the portfolio&apos;s FastAPI &amp; Python backend endpoints, edit JSON payloads,
            and inspect live responses and Python <code className="text-neon-cyan">httpx</code> snippets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Endpoint List — left panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-2.5 min-w-0"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-widest">
                Endpoints
              </p>
              {config.apiBaseUrl && (
                <button
                  type="button"
                  onClick={() => setTryLiveBackend((p) => !p)}
                  className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    tryLiveBackend
                      ? 'bg-green-500/10 border-green-500/40 text-green-400'
                      : 'bg-white/5 border-white/10 text-text-secondary hover:text-text-primary'
                  }`}
                  title="Toggle calling the configured FastAPI backend URL"
                >
                  <Server className="w-3 h-3" />
                  {tryLiveBackend ? 'Live API On' : 'Simulated Mode'}
                </button>
              )}
            </div>

            {endpoints.map((ep) => (
              <button
                key={ep.id}
                onClick={() => selectEndpoint(ep)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                  selected.id === ep.id
                    ? 'bg-bg-surface border-neon-cyan/40 shadow-neon-cyan/10 shadow-lg'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/15 hover:bg-white/[0.04]'
                }`}
                aria-pressed={selected.id === ep.id}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded border font-mono shrink-0 ${methodColors[ep.method]}`}
                  >
                    {ep.method}
                  </span>
                  <span className="text-sm text-text-primary font-mono truncate">
                    {ep.path}
                  </span>
                </div>
                <p className="text-xs text-text-secondary mt-1.5">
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
            className="lg:col-span-3 flex flex-col gap-4 min-w-0"
          >
            {/* Request bar */}
            <div className="rounded-xl bg-bg-surface border border-white/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`text-xs sm:text-sm font-bold px-2.5 py-1 rounded border font-mono shrink-0 ${methodColors[selected.method]}`}
                  >
                    {selected.method}
                  </span>
                  <code className="text-xs sm:text-sm text-text-primary font-mono break-all">
                    {selected.path}
                  </code>
                </div>

                <button
                  onClick={runRequest}
                  disabled={running}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-electric-blue to-neon-cyan text-white text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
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

              {selected.body && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="playground-json-body"
                      className="text-xs text-text-secondary font-medium"
                    >
                      Request Body (Editable JSON):
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setBodyText(JSON.stringify(selected.body, null, 2));
                        setJsonError(null);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-neon-cyan transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  </div>
                  <textarea
                    id="playground-json-body"
                    value={bodyText}
                    onChange={(e) => {
                      setBodyText(e.target.value);
                      setJsonError(null);
                    }}
                    rows={5}
                    spellCheck={false}
                    className="w-full text-xs text-neon-cyan/90 bg-black/40 border border-white/10 focus:border-neon-cyan/50 rounded-lg p-3 font-mono leading-relaxed outline-none resize-y"
                  />
                  {jsonError && (
                    <p className="text-xs text-red-400 mt-1" role="alert">
                      {jsonError}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Response area */}
            <div className="rounded-xl bg-bg-surface border border-white/10 overflow-hidden flex-1 min-h-[260px]">
              {/* Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/5">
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
                      <span className="px-2 py-0.5 rounded bg-white/5 text-text-secondary capitalize">
                        {responseSource}
                      </span>
                      <span className={`flex items-center gap-1 font-mono ${statusColor(statusCode)}`}>
                        {statusCode < 400 ? (
                          <CheckCircle className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        {statusCode}
                      </span>
                      <span className="flex items-center gap-1 text-text-secondary font-mono">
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
              <div className="p-4">
                <AnimatePresence mode="wait">
                  {running && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-44 text-text-secondary gap-3"
                    >
                      <span className="w-8 h-8 border-2 border-white/10 border-t-neon-cyan rounded-full animate-spin" />
                      <p className="text-sm">Waiting for response…</p>
                    </motion.div>
                  )}

                  {!running && response && activeTab === 'response' && (
                    <motion.pre
                      key={`response-${selected.id}-${elapsed}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-green-300 font-mono leading-relaxed overflow-x-auto max-h-72 whitespace-pre-wrap break-words"
                    >
                      {responseJson}
                    </motion.pre>
                  )}

                  {!running && activeTab === 'python' && (
                    <motion.pre
                      key={`python-${selected.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-neon-cyan/90 font-mono leading-relaxed overflow-x-auto max-h-72 whitespace-pre-wrap break-words"
                    >
                      {selected.pythonExample}
                    </motion.pre>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
