import { getLeads } from '@/app/actions'
import { logoutAdmin } from './login/actions'
import LeadTable from './LeadTable'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const leadsList = await getLeads()

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">리드 관리</h1>
            <p className="mt-1 text-zinc-500">총 {leadsList.length}건</p>
          </div>
          <form action={logoutAdmin}>
            <button
              type="submit"
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-50"
            >
              로그아웃
            </button>
          </form>
        </div>
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <LeadTable leads={leadsList} />
        </div>
      </div>
    </div>
  )
}
