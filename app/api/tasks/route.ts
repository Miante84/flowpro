import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { requireUserId } from '@/lib/session'
import { withPrismaErrorHandling } from '@/lib/prisma-errors'

export const dynamic = 'force-dynamic'

const schema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  dueDate: z.string().max(100).optional(),
  tags: z.array(z.string().max(50)).max(10).optional(),
})

export async function GET() {
  return withPrismaErrorHandling(async () => {
    const userId = await requireUserId()
    if (!userId) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

    const tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(tasks)
  })
}

export async function POST(req: NextRequest) {
  return withPrismaErrorHandling(async () => {
    const userId = await requireUserId()
    if (!userId) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

    const parsed = schema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: 'Données invalides', details: parsed.error.flatten() }, { status: 400 })
    }

    const task = await prisma.task.create({
      data: { ...parsed.data, userId },
    })
    return NextResponse.json(task, { status: 201 })
  })
}
