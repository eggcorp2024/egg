import { getLeads } from '@/app/actions'
import LeadTable from './LeadTable'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const leadsList = await getLeads()

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-zinc-900">리드 관리</h1>
          <p className="mt-1 text-zinc-500">총 {leadsList.length}건</p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <LeadTable leads={leadsList} />
        </div>
      </div>
    </div>
  )
}
