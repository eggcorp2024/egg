import { LeadForm } from '@/app/components/LeadForm'

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-2xl font-semibold text-zinc-900">문의하기</h1>
        <p className="mb-6 text-sm text-zinc-500">
          아래 정보를 입력하시면 담당자가 연락드립니다.
        </p>
        <LeadForm />
      </div>
    </div>
  )
}
