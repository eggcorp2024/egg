'use client'

import { useState } from 'react'

export function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false)

  if (shouldThrow) {
    throw new Error('테스트용 에러: 에러 바운더리 동작 확인')
  }

  return (
    <button
      onClick={() => setShouldThrow(true)}
      className="mt-4 w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-xs text-red-500 transition-colors hover:bg-red-100"
    >
      [테스트] 에러 발생시키기
    </button>
  )
}
