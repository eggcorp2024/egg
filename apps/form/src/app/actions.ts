'use server'

import { Resend } from 'resend'
import { db, leads, handleDbError } from '@lead-collector/db'
import type { ActionState } from '@lead-collector/db'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function submitLead(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const name = (formData.get('name') as string)?.trim()
  const email = (formData.get('email') as string)?.trim()
  const phone = (formData.get('phone') as string)?.trim()

  if (!name || !email || !phone) {
    return { success: false, message: '모든 항목을 입력해주세요.' }
  }

  try {
    await db.insert(leads).values({ name, email, phone })
  } catch (err) {
    return handleDbError(err)
  }

  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? 'onboarding@resend.dev',
    to: process.env.EMAIL_TO ?? email,
    subject: '문의가 접수되었습니다',
    html: `
      <p>${name}님, 안녕하세요.</p>
      <p>문의가 정상적으로 접수되었습니다. 담당자가 확인 후 연락드리겠습니다.</p>
      <br/>
      <p><strong>접수 정보</strong></p>
      <ul>
        <li>이름: ${name}</li>
        <li>이메일: ${email}</li>
        <li>전화번호: ${phone}</li>
      </ul>
    `,
  })

  return { success: true, message: '제출이 완료되었습니다. 감사합니다!' }
}

export async function reportError(errorMessage: string, digest?: string): Promise<void> {
  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM ?? 'onboarding@resend.dev',
      to: 'eggcorp2024@gmail.com',
      subject: `[Lead Collector] 에러 발생`,
      html: `
        <p><strong>에러가 발생했습니다.</strong></p>
        <p><strong>메시지:</strong> ${errorMessage}</p>
        ${digest ? `<p><strong>에러 코드:</strong> ${digest}</p>` : ''}
        <p><strong>시각:</strong> ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}</p>
      `,
    })
  } catch {
    // 이메일 전송 실패 시 에러를 전파하지 않음
  }
}
