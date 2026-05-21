'use client'

import { useEffect } from 'react'
import { reportError } from './actions'

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    console.error(error)
    reportError(error.message, error.digest)
  }, [error])

  return (
    <html lang="ko">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#fafafa',
          fontFamily: 'system-ui, sans-serif',
          padding: '1rem',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '28rem',
            borderRadius: '1rem',
            border: '1px solid #e4e4e7',
            backgroundColor: '#ffffff',
            padding: '2rem',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚠️</div>
          <h2
            style={{
              margin: '0 0 0.5rem',
              fontSize: '1.25rem',
              fontWeight: 600,
              color: '#18181b',
            }}
          >
            예기치 못한 오류가 발생했습니다
          </h2>
          <p
            style={{
              margin: '0 0 1.5rem',
              fontSize: '0.875rem',
              color: '#71717a',
            }}
          >
            서비스 이용에 불편을 드려 죄송합니다. 잠시 후 다시 시도해 주세요.
          </p>
          {error.digest && (
            <p
              style={{
                marginBottom: '1rem',
                fontFamily: 'monospace',
                fontSize: '0.75rem',
                color: '#a1a1aa',
              }}
            >
              오류 코드: {error.digest}
            </p>
          )}
          <button
            onClick={unstable_retry}
            style={{
              borderRadius: '0.5rem',
              backgroundColor: '#18181b',
              padding: '0.625rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: '#ffffff',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            다시 시도
          </button>
        </div>
      </body>
    </html>
  )
}
