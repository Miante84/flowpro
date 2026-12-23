"use client"
import dynamic from 'next/dynamic'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { SessionProvider } from 'next-auth/react'

// Chargement différé des composants PWA (non critiques pour le premier rendu)
const PWARegister = dynamic(() => import('@/components/PWARegister'), { ssr: false })
const InstallPrompt = dynamic(() => import('@/components/InstallPrompt'), { ssr: false })

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        {children}
        <Toaster richColors position="top-right" />
        <PWARegister />
        <InstallPrompt />
      </ThemeProvider>
    </SessionProvider>
  )
}
