import { NextRequest, NextResponse } from 'next/server'
import { requireUserId } from '@/lib/session'

export async function POST(req: NextRequest) {
  if (!(await requireUserId())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const { query } = await req.json()

    if (typeof query !== 'string' || !query.trim()) {
      return NextResponse.json({ error: 'Requête vide' }, { status: 400 })
    }

    if (!process.env.TAVILY_API_KEY) {
      return NextResponse.json({ error: 'Clé TAVILY_API_KEY manquante' }, { status: 503 })
    }

    const r = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.TAVILY_API_KEY}`,
      },
      body: JSON.stringify({ query: query.slice(0, 300), max_results: 8 }),
    })

    if (!r.ok) {
      console.error('[Research] Tavily status:', r.status)
      return NextResponse.json({ error: 'Recherche indisponible' }, { status: 502 })
    }

    const data = await r.json()

    const insights = (data.results ?? []).map((x: any, i: number) => ({
      id: 'r' + i,
      title: x.title,
      summary: String(x.content ?? '').slice(0, 280),
      source: new URL(x.url).hostname.replace(/^www\./, ''),
      url: x.url,
      relevance: Math.round((x.score ?? 0) * 100),
      category: 'Web',
      date: x.published_date ?? 'Web',
    }))

    return NextResponse.json({ insights })
  } catch (err: any) {
    console.error('[Research]', err?.message || err)
    return NextResponse.json({ error: 'Erreur lors de la recherche' }, { status: 500 })
  }
}
