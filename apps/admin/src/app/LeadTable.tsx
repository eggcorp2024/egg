'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import type { Lead } from '@lead-collector/db'
import { updateLead, deleteLead } from '@/app/actions'

export default function LeadTable({ leads }: { leads: Lead[] }) {
  const router = useRouter()
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function openEdit(lead: Lead) {
    setEditingId(lead.id)
    setFormData({ name: lead.name, email: lead.email, phone: lead.phone })
    setError('')
  }

  function closeModal() {
    setEditingId(null)
    setError('')
  }

  function handleDelete(id: number) {
    startTransition(async () => {
      const result = await deleteLead(id)
      if (result.success) {
        router.refresh()
      } else {
        setError(result.message)
      }
    })
  }

  function handleSave() {
    if (editingId === null) return
    startTransition(async () => {
      const result = await updateLead(editingId, formData)
      if (result.success) {
        closeModal()
        router.refresh()
      } else {
        setError(result.message)
      }
    })
  }

  return (
    <>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50">
            <th className="px-4 py-3 text-left font-medium text-zinc-500">번호</th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">이름</th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">이메일</th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">전화번호</th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500">등록일</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {leads.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-12 text-center text-zinc-400">
                등록된 리드가 없습니다.
              </td>
            </tr>
          ) : (
            leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-zinc-50">
                <td className="px-4 py-3 text-zinc-400">{lead.id}</td>
                <td className="px-4 py-3 font-medium text-zinc-900">{lead.name}</td>
                <td className="px-4 py-3 text-zinc-600">{lead.email}</td>
                <td className="px-4 py-3 text-zinc-600">{lead.phone}</td>
                <td className="px-4 py-3 text-zinc-400">
                  {new Date(lead.createdAt).toLocaleDateString('ko-KR')}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => openEdit(lead)}
                      title="수정"
                      className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(lead.id)}
                      disabled={isPending}
                      title="삭제"
                      className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {editingId !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">리드 수정</h2>
            <div className="flex flex-col gap-3">
              {[
                { label: '이름', key: 'name', type: 'text' },
                { label: '이메일', key: 'email', type: 'email' },
                { label: '전화번호', key: 'phone', type: 'tel' },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="mb-1 block text-sm font-medium text-zinc-700">{label}</label>
                  <input
                    type={type}
                    value={formData[key as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
                  />
                </div>
              ))}
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="rounded-lg border border-zinc-200 px-4 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-50"
              >
                취소
              </button>
              <button
                onClick={handleSave}
                disabled={isPending}
                className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
              >
                {isPending ? '저장 중...' : '저장'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
