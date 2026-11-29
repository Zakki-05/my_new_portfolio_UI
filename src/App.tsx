import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from './contexts/ThemeContext'
import { ChatProvider } from './contexts/ChatContext'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import Layout from './components/layout/Layout'
import './i18n'
import './styles/globals.css'

// Pages
const HomePage = React.lazy(() => import('./pages/HomePage'))
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'))

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function LoadingFallback() {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ background: '#050508' }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="text-3xl font-space font-bold gradient-text animate-pulse" aria-hidden="true">
          ZAKKI.DEV
        </div>
        <div className="w-48 h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(37,99,235,0.2)' }} aria-hidden="true">
          <div className="h-full rounded-full shimmer" style={{ background: 'linear-gradient(90deg, #2563EB, #22D3EE)' }} />
        </div>
        <span className="sr-only">Loading portfolio...</span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <ChatProvider>
            <BrowserRouter>
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<Layout><HomePage /></Layout>} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </ChatProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}
