'use client'

import { useEffect } from 'react'
import { reportError } from './actions'

export default function Error({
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
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm text-center">
        <div className="mb-4 text-4xl">⚠️</div>
        <h2 className="mb-2 text-xl font-semibold text-zinc-900">
          오류가 발생했습니다
        </h2>
        <p className="mb-6 text-sm text-zinc-500">
          페이지를 불러오는 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.
        </p>
        {error.digest && (
          <p className="mb-4 font-mono text-xs text-zinc-400">
            오류 코드: {error.digest}
          </p>
        )}
        <button
          onClick={unstable_retry}
          className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          다시 시도
        </button>
      </div>
    </div>
  )
}
