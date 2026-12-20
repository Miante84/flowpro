import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { requireUserId } from '@/lib/session'
import { withPrismaErrorHandling } from '@/lib/prisma-errors'

const schema = z.object({
  status: z.enum(['todo', 'in_progress', 'done']),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  return withPrismaErrorHandling(async () => {
    const userId = await requireUserId()
    if (!userId) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

    const parsed = schema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: 'Données invalides' }, { status: 400 })
    }

    const { count } = await prisma.task.updateMany({
      where: { id: params.id, userId },
      data: { status: parsed.data.status },
    })

    if (!count) {
      return NextResponse.json({ error: 'Tâche introuvable' }, { status: 404 })
    }

    return NextResponse.json({ ok: true })
  })
}
