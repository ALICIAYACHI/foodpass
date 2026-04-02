import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'

export const metadata: Metadata = {
  title: 'FoodPass — Management',
  description: 'Sistema de gestión de comedores institucionales',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        <Sidebar />
        <div style={{
          marginLeft: 'var(--sidebar-width)',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <Header />
          <main style={{
            flex: 1,
            padding: '28px',
            background: 'var(--cream)',
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}