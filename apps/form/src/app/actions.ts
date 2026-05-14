'use server'

import { db, leads, handleDbError } from '@lead-collector/db'
import type { ActionState } from '@lead-collector/db'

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
  } catch (err) {
    return handleDbError(err)
  }
}
