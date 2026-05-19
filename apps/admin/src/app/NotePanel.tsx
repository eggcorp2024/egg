'use client'

import { useState, useEffect, useTransition } from 'react'
import type { Note } from '@lead-collector/db'
import { getNotesByLead, createNote, deleteNote } from '@/app/actions'
import Modal from '@/app/Modal'
import { TrashIcon, CloseIcon } from '@/app/icons'

interface NotePanelProps {
  leadId: number
  leadName: string
  onClose: () => void
}

export default function NotePanel({ leadId, leadName, onClose }: NotePanelProps) {
  const [noteList, setNoteList] = useState<Note[]>([])
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [isAdding, startAdd] = useTransition()
  const [isDeletingId, setIsDeletingId] = useState<number | null>(null)
  const [, startDelete] = useTransition()

  useEffect(() => {
    let cancelled = false
    getNotesByLead(leadId).then((data) => { if (!cancelled) setNoteList(data) })
    return () => { cancelled = true }
  }, [leadId])

  function handleAdd() {
    setError('')
    startAdd(async () => {
      const result = await createNote(leadId, content)
      if (result.success && result.note) {
        setContent('')
        setNoteList((prev) => [result.note!, ...prev])
      } else if (!result.success) {
        setError(result.message)
      }
    })
  }

  function handleDelete(id: number) {
    setIsDeletingId(id)
    startDelete(async () => {
      const result = await deleteNote(id)
      if (result.success) {
        setNoteList((prev) => prev.filter((n) => n.id !== id))
      } else {
        setError(result.message)
      }
      setIsDeletingId(null)
    })
  }

  return (
    <Modal onClose={onClose}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900">{leadName} 메모</h2>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="mb-4 flex flex-col gap-2">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="메모를 입력하세요..."
          rows={2}
          className="w-full resize-none rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          onClick={handleAdd}
          disabled={isAdding}
          className="self-end rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
        >
          {isAdding ? '저장 중...' : '추가'}
        </button>
      </div>

      <div className="max-h-64 overflow-y-auto divide-y divide-zinc-100">
        {noteList.length === 0 ? (
          <p className="py-8 text-center text-sm text-zinc-400">메모가 없습니다.</p>
        ) : (
          noteList.map((note) => (
            <div key={note.id} className="flex items-start justify-between gap-3 py-3">
              <div className="flex-1 min-w-0">
                <p className="whitespace-pre-wrap break-words text-sm text-zinc-800">{note.content}</p>
                <p className="mt-1 text-xs text-zinc-400">
                  {new Date(note.createdAt).toLocaleString('ko-KR')}
                </p>
              </div>
              <button
                onClick={() => handleDelete(note.id)}
                disabled={isDeletingId === note.id}
                className="mt-0.5 shrink-0 rounded-lg p-1 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
              >
                <TrashIcon size={13} />
              </button>
            </div>
          ))
        )}
      </div>
    </Modal>
  )
}
