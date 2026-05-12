'use server'

import { db } from '@/db'
import { leads } from '@/db/schema'

type ActionState = {
  success: boolean
  message: string
}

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
    return { success: true, message: '제출이 완료되었습니다. 감사합니다!' }
  } catch (err: any) {
    if (err?.code === '23505') {
      return { success: false, message: '이미 등록된 이메일입니다.' }
    }
    return { success: false, message: '오류가 발생했습니다. 다시 시도해주세요.' }
  }
}
