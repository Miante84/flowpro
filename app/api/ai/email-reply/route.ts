import { NextRequest, NextResponse } from 'next/server'
import { openai, SYSTEM_PROMPTS } from '@/lib/openai'
import { requireUserId } from '@/lib/session'

export async function POST(req: NextRequest) {
  if (!(await requireUserId())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { sender, subject, body, tone } = await req.json()

    if (!sender || !subject || !body) {
      return NextResponse.json({ error: 'Champs manquants (sender, subject, body)' }, { status: 400 })
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'Clé OPENAI_API_KEY manquante' }, { status: 503 })
    }

    const c = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.7,
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.emailReply },
        { role: 'user', content: `Expéditeur: ${sender}\nObjet: ${subject}\nMessage: ${body}\nTon: ${tone ?? 'professionnel'}` },
      ],
    })

    return NextResponse.json({ reply: c.choices[0].message.content?.trim() ?? '' })
  } catch (err: any) {
    console.error('[AI email-reply]', err?.message || err)
    if (err?.status === 429) {
      return NextResponse.json({ error: 'Limite OpenAI atteinte, réessayez plus tard' }, { status: 429 })
    }
    return NextResponse.json({ error: 'Erreur lors de la génération de la réponse' }, { status: 500 })
  }
}
