'use client'

import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Resumen general del sistema' },
  '/tickets': { title: 'Tickets', subtitle: 'Validación y control de tickets' },
  '/pos': { title: 'POS — Venta Presencial', subtitle: 'Registro de ventas en ventanilla' },
  '/productos': { title: 'Productos', subtitle: 'Gestión del catálogo' },
  '/reportes': { title: 'Reportes', subtitle: 'Análisis y exportación de datos' },
  '/usuarios': { title: 'Usuarios', subtitle: 'Gestión de cuentas y roles' },
  '/configuracion': { title: 'Configuración', subtitle: 'Ajustes del sistema' },
}

export default function Header() {
  const pathname = usePathname()
  const page = pageTitles[pathname] || { title: 'FoodPass', subtitle: '' }
  const [time, setTime] = useState('')
  const [notifications] = useState(3)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header style={{
      height: 64,
      background: 'var(--white)',
      borderBottom: '1px solid var(--gray-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      {/* Page title */}
      <div>
        <h1 style={{
          fontFamily: 'Plus Jakarta Sans',
          fontSize: 18,
          fontWeight: 700,
          color: 'var(--gray-800)',
          lineHeight: 1
        }}>{page.title}</h1>
        <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 3 }}>{page.subtitle}</p>
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Institution badge */}
        <div style={{
          background: 'var(--green-pale)',
          color: 'var(--green-dark)',
          fontSize: 12,
          fontWeight: 600,
          padding: '4px 12px',
          borderRadius: 99,
          border: '1px solid rgba(45,106,79,0.2)'
        }}>
          FoodPass Management
        </div>

        {/* Clock */}
        <div style={{
          fontFamily: 'Plus Jakarta Sans',
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--gray-600)',
          letterSpacing: '0.02em',
          minWidth: 80,
          textAlign: 'right'
        }}>
          {time}
        </div>

        {/* Notifications */}
        <button style={{
          position: 'relative',
          background: 'var(--gray-100)',
          border: 'none',
          borderRadius: 10,
          width: 38,
          height: 38,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--gray-600)'
        }}>
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {notifications > 0 && (
            <span style={{
              position: 'absolute',
              top: 6,
              right: 6,
              width: 16,
              height: 16,
              background: 'var(--orange)',
              color: '#fff',
              fontSize: 9,
              fontWeight: 700,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid white'
            }}>
              {notifications}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}