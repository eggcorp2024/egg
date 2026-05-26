import { NextRequest, NextResponse } from 'next/server'
import { db, leads, notes } from '@lead-collector/db'
import { desc, gte, eq } from 'drizzle-orm'

export async function GET(req: NextRequest) {
  const apiKey = req.headers.get('authorization')?.replace('Bearer ', '')
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const daysParam = req.nextUrl.searchParams.get('days')
  const days = daysParam ? parseInt(daysParam, 10) : 3
  if (isNaN(days) || days < 1) {
    return NextResponse.json({ error: 'Invalid days parameter' }, { status: 400 })
  }

  const since = new Date()
  since.setDate(since.getDate() - days)

  const leadRows = await db
    .select()
    .from(leads)
    .where(gte(leads.createdAt, since))
    .orderBy(desc(leads.createdAt))

  const result = await Promise.all(
    leadRows.map(async (lead) => {
      const noteRows = await db
        .select()
        .from(notes)
        .where(eq(notes.leadId, lead.id))
        .orderBy(desc(notes.createdAt))
      return { ...lead, notes: noteRows }
    })
  )

  return NextResponse.json({ days, leads: result })
}
