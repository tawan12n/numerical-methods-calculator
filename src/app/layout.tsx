import type { Metadata } from 'next'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'
import './globals.css'

export const metadata: Metadata = {
  title: 'Numerical Method',
  description: 'Web calculator for numerical methods',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-dark text-dark">
        {/* prepend: MUI styles come first, so Tailwind classes can override them */}
        <AppRouterCacheProvider options={{ prepend: true }}>{children}</AppRouterCacheProvider>
      </body>
    </html>
  )
}
