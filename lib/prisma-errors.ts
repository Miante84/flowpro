import { Prisma } from '@prisma/client'
import { NextResponse } from 'next/server'

/**
 * Convertit une erreur Prisma en réponse HTTP claire.
 * À utiliser dans les routes API.
 */
export function handlePrismaError(error: unknown): NextResponse {
  // Erreurs connues de Prisma
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002': {
        // Unique constraint violation
        const target = (error.meta?.target as string[])?.join(', ') || 'champ'
        return NextResponse.json(
          { error: `Cette valeur existe déjà (${target})` },
          { status: 409 }
        )
      }
      case 'P2025': {
        // Record not found
        return NextResponse.json(
          { error: 'Enregistrement introuvable' },
          { status: 404 }
        )
      }
      case 'P2003': {
        // Foreign key constraint
        return NextResponse.json(
          { error: 'Référence invalide (clé étrangère)' },
          { status: 400 }
        )
      }
      case 'P2014': {
        // Required relation violation
        return NextResponse.json(
          { error: 'Relation requise manquante' },
          { status: 400 }
        )
      }
      default:
        console.error('[Prisma Known Error]', error.code, error.message)
        return NextResponse.json(
          { error: 'Erreur base de données', code: error.code },
          { status: 500 }
        )
    }
  }

  // Erreurs de validation Prisma
  if (error instanceof Prisma.PrismaClientValidationError) {
    console.error('[Prisma Validation]', error.message)
    return NextResponse.json(
      { error: 'Données invalides pour la base de données' },
      { status: 400 }
    )
  }

  // Erreurs d'initialisation (connexion DB)
  if (error instanceof Prisma.PrismaClientInitializationError) {
    console.error('[Prisma Init]', error.message)
    return NextResponse.json(
      { error: 'Impossible de se connecter à la base de données' },
      { status: 503 }
    )
  }

  // Erreurs de runtime Prisma
  if (error instanceof Prisma.PrismaClientRustPanicError) {
    console.error('[Prisma Panic]', error.message)
    return NextResponse.json(
      { error: 'Erreur interne de la base de données' },
      { status: 500 }
    )
  }

  // Erreur inconnue
  console.error('[Unknown Error]', error)
  return NextResponse.json(
    { error: 'Erreur serveur interne' },
    { status: 500 }
  )
}

/**
 * Wrapper pratique pour les handlers API
 * Usage:
 *   return withPrismaErrorHandling(async () => {
 *     const data = await prisma.xxx...
 *     return NextResponse.json(data)
 *   })
 */
export async function withPrismaErrorHandling(
  fn: () => Promise<NextResponse>
): Promise<NextResponse> {
  try {
    return await fn()
  } catch (error) {
    return handlePrismaError(error)
  }
}
