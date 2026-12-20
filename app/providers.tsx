"use client"
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { SessionProvider } from 'next-auth/react'
import PWARegister from '@/components/PWARegister'
import InstallPrompt from '@/components/InstallPrompt'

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
