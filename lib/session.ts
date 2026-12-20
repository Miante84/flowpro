import { getServerSession } from 'next-auth'
import { authOptions } from './auth'

export async function requireUserId(): Promise<string | null> {
  const s = await getServerSession(authOptions)
  return ((s?.user as any)?.id as string | undefined) ?? null
}
