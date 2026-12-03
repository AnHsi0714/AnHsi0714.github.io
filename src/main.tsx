import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { LanguageProvider } from './context/LanguageContext'
import { TrailProvider } from './context/TrailContext'
import { ToastProvider } from './context/ToastContext'
import './index.css'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <TrailProvider>
        <ToastProvider>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
          </QueryClientProvider>
        </ToastProvider>
      </TrailProvider>
    </LanguageProvider>
  </StrictMode>,
)
