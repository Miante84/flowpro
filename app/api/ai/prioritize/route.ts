import { NextRequest, NextResponse } from 'next/server'
import { openai, SYSTEM_PROMPTS } from '@/lib/openai'
import { requireUserId } from '@/lib/session'

export async function POST(req: NextRequest) {
  if (!(await requireUserId())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { tasks } = await req.json()

    if (!Array.isArray(tasks) || tasks.length === 0) {
      return NextResponse.json({ error: 'Liste de tâches invalide ou vide' }, { status: 400 })
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'Clé OPENAI_API_KEY manquante' }, { status: 503 })
    }

    const c = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.3,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.taskPrioritize },
        { role: 'user', content: JSON.stringify(tasks) },
      ],
    })

    const content = c.choices[0].message.content ?? '{}'
    return NextResponse.json(JSON.parse(content))
  } catch (err: any) {
    console.error('[AI prioritize]', err?.message || err)
    if (err?.status === 429) {
      return NextResponse.json({ error: 'Limite OpenAI atteinte, réessayez plus tard' }, { status: 429 })
    }
    return NextResponse.json({ error: 'Erreur lors de la priorisation' }, { status: 500 })
  }
}
