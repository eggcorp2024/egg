'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import type { Lead } from '@lead-collector/db'
import { updateLead, deleteLead } from '@/app/actions'
import NotePanel from '@/app/NotePanel'
import Modal from '@/app/Modal'
import { TrashIcon, EditIcon, NoteIcon } from '@/app/icons'

export default function LeadTable({ leads }: { leads: Lead[] }) {
  const router = useRouter()
  const [editingLead, setEditingLead] = useState<Lead | null>(null)
  const [noteLead, setNoteLead] = useState<{ id: number; name: string } | null>(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function openEdit(lead: Lead) {
    setEditingLead(lead)
    setFormData({ name: lead.name, email: lead.email, phone: lead.phone })
    setError('')
  }

  function closeModal() {
    setEditingLead(null)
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
    if (editingLead === null) return
    startTransition(async () => {
      const result = await updateLead(editingLead.id, formData)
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
                      onClick={() => setNoteLead({ id: lead.id, name: lead.name })}
                      title="메모"
                      className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                    >
                      <NoteIcon />
                    </button>
                    <button
                      onClick={() => openEdit(lead)}
                      title="수정"
                      className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                    >
                      <EditIcon />
                    </button>
                    <button
                      onClick={() => handleDelete(lead.id)}
                      disabled={isPending}
                      title="삭제"
                      className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {noteLead !== null && (
        <NotePanel
          leadId={noteLead.id}
          leadName={noteLead.name}
          onClose={() => setNoteLead(null)}
        />
      )}

      {editingLead !== null && (
        <Modal onClose={closeModal}>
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
        </Modal>
      )}
    </>
  )
}
