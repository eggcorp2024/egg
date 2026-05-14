'use server'

import { db, leads, handleDbError } from '@lead-collector/db'
import type { Lead, ActionState } from '@lead-collector/db'
import { eq, desc } from 'drizzle-orm'

export async function getLeads(): Promise<Lead[]> {
  return db.select().from(leads).orderBy(desc(leads.createdAt))
}

export async function updateLead(
  id: number,
  data: { name: string; email: string; phone: string }
): Promise<ActionState> {
  const name = data.name?.trim()
  const email = data.email?.trim()
  const phone = data.phone?.trim()

  if (!name || !email || !phone) {
    return { success: false, message: '모든 항목을 입력해주세요.' }
  }

  try {
    await db.update(leads).set({ name, email, phone }).where(eq(leads.id, id))
    return { success: true, message: '수정되었습니다.' }
  } catch (err) {
    return handleDbError(err)
  }
}

export async function deleteLead(id: number): Promise<ActionState> {
  try {
    await db.delete(leads).where(eq(leads.id, id))
    return { success: true, message: '삭제되었습니다.' }
  } catch (err) {
    return handleDbError(err)
  }
}
